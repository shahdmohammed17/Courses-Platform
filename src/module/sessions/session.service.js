import fs from "fs";
import path from "path";
import Session from "./session.model.js";
import Course from "../courses/course.model.js";
import Enrollment from "../enrollments/enrollment.model.js";

export const createSessionService = async (req) => {
  const { courseId } = req.params;
  const { title, order, contentType, duration } = req.body;

  const course = await Course.findById(courseId);
  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    throw error;
  }

  if (course.teacher.toString() !== req.user._id.toString()) {
    const error = new Error("You are not allowed to add sessions to this course");
    error.statusCode = 403;
    throw error;
  }

  if (!req.file) {
    const error = new Error("Session file is required");
    error.statusCode = 400;
    throw error;
  }

  if (contentType === "video" && !req.file.mimetype.startsWith("video/")) {
    const error = new Error("Uploaded file must be a video");
    error.statusCode = 400;
    throw error;
  }

  if (contentType === "pdf" && req.file.mimetype !== "application/pdf") {
    const error = new Error("Uploaded file must be a PDF");
    error.statusCode = 400;
    throw error;
  }

  const existingOrder = await Session.findOne({ course: courseId, order });
  if (existingOrder) {
    const error = new Error("This session order already exists in the course");
    error.statusCode = 400;
    throw error;
  }

  const session = await Session.create({
    course: courseId,
    title,
    order,
    contentType,
    filePath: req.file.path,
    duration: duration || 0,
  });

  return {
    message: "Session created successfully",
    session,
  };
};

export const getCourseSessionsService = async (courseId) => {
  const course = await Course.findById(courseId);
  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    throw error;
  }

  const sessions = await Session.find({ course: courseId }).sort({ order: 1 });

  return {
    results: sessions.length,
    sessions,
  };
};

export const getSessionByIdService = async (id) => {
  const session = await Session.findById(id).populate("course", "title teacher");
  if (!session) {
    const error = new Error("Session not found");
    error.statusCode = 404;
    throw error;
  }

  return session;
};

export const updateSessionService = async (req) => {
  const { id } = req.params;

  const session = await Session.findById(id).populate("course");
  if (!session) {
    const error = new Error("Session not found");
    error.statusCode = 404;
    throw error;
  }

  if (session.course.teacher.toString() !== req.user._id.toString()) {
    const error = new Error("You are not allowed to update this session");
    error.statusCode = 403;
    throw error;
  }

  const { title, order, contentType, duration } = req.body;

  if (order && Number(order) !== session.order) {
    const existingOrder = await Session.findOne({
      course: session.course._id,
      order: Number(order),
      _id: { $ne: session._id },
    });

    if (existingOrder) {
      const error = new Error("This session order already exists in the course");
      error.statusCode = 400;
      throw error;
    }
  }

  if (req.file) {
    const targetType = contentType || session.contentType;

    if (targetType === "video" && !req.file.mimetype.startsWith("video/")) {
      const error = new Error("Uploaded file must be a video");
      error.statusCode = 400;
      throw error;
    }

    if (targetType === "pdf" && req.file.mimetype !== "application/pdf") {
      const error = new Error("Uploaded file must be a PDF");
      error.statusCode = 400;
      throw error;
    }

    if (fs.existsSync(session.filePath)) {
      fs.unlinkSync(session.filePath);
    }

    session.filePath = req.file.path;
  }

  if (title) session.title = title;
  if (order) session.order = Number(order);
  if (contentType) session.contentType = contentType;
  if (duration !== undefined) session.duration = Number(duration);

  await session.save();

  return {
    message: "Session updated successfully",
    session,
  };
};

export const deleteSessionService = async (req) => {
  const { id } = req.params;

  const session = await Session.findById(id).populate("course");
  if (!session) {
    const error = new Error("Session not found");
    error.statusCode = 404;
    throw error;
  }

  if (session.course.teacher.toString() !== req.user._id.toString()) {
    const error = new Error("You are not allowed to delete this session");
    error.statusCode = 403;
    throw error;
  }

  if (fs.existsSync(session.filePath)) {
    fs.unlinkSync(session.filePath);
  }

  await session.deleteOne();

  return {
    message: "Session deleted successfully",
  };
};

const checkStudentSessionAccess = async (studentId, sessionId) => {
  const session = await Session.findById(sessionId);
  if (!session) {
    const error = new Error("Session not found");
    error.statusCode = 404;
    throw error;
  }

  const enrollment = await Enrollment.findOne({
    student: studentId,
    course: session.course,
  });

  if (!enrollment) {
    const error = new Error("You must be enrolled in this course");
    error.statusCode = 403;
    throw error;
  }

  if (session.order > 1) {
    const previousSession = await Session.findOne({
      course: session.course,
      order: session.order - 1,
    });

    if (previousSession) {
      const passedPrevious = enrollment.completedSessions.some(
        (completedSessionId) =>
          completedSessionId.toString() === previousSession._id.toString()
      );

      if (!passedPrevious) {
        const error = new Error("You must pass the previous session quiz first");
        error.statusCode = 403;
        throw error;
      }
    }
  }

  return session;
};

export const streamVideoService = async (req, res) => {
  const { id } = req.params;

  const session = await checkStudentSessionAccess(req.user._id, id);

  if (session.contentType !== "video") {
    const error = new Error("This session is not a video session");
    error.statusCode = 400;
    throw error;
  }

  if (!fs.existsSync(session.filePath)) {
    const error = new Error("Video file not found");
    error.statusCode = 404;
    throw error;
  }

  const range = req.headers.range;
  if (!range) {
    const error = new Error("Range header is required");
    error.statusCode = 400;
    throw error;
  }

  const videoPath = path.resolve(session.filePath);
  const videoSize = fs.statSync(videoPath).size;

  const CHUNK_SIZE = 10 ** 6;
  const start = Number(range.replace(/\D/g, ""));
  const end = Math.min(start + CHUNK_SIZE - 1, videoSize - 1);
  const contentLength = end - start + 1;

  const headers = {
    "Content-Range": `bytes ${start}-${end}/${videoSize}`,
    "Accept-Ranges": "bytes",
    "Content-Length": contentLength,
    "Content-Type": "video/mp4",
  };

  res.writeHead(206, headers);

  const videoStream = fs.createReadStream(videoPath, { start, end });
  videoStream.pipe(res);
};

export const servePdfService = async (req, res) => {
  const { id } = req.params;

  const session = await checkStudentSessionAccess(req.user._id, id);

  if (session.contentType !== "pdf") {
    const error = new Error("This session is not a PDF session");
    error.statusCode = 400;
    throw error;
  }

  if (!fs.existsSync(session.filePath)) {
    const error = new Error("PDF file not found");
    error.statusCode = 404;
    throw error;
  }

  const pdfPath = path.resolve(session.filePath);

  res.setHeader("Content-Type", "application/pdf");
  return res.sendFile(pdfPath);
};