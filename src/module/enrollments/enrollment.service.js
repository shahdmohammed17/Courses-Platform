import Enrollment from "./enrollment.model.js";
import Course from "../courses/course.model.js";
import { createTransactionService } from "../transactions/transaction.service.js";

export const subscribeToCourseService = async (req) => {
  const { id } = req.params;
  const { cardNumber } = req.body;

  const course = await Course.findById(id);
  if (!course) {
    const error = new Error("Course not found");
    error.statusCode = 404;
    throw error;
  }

  const existingEnrollment = await Enrollment.findOne({
    student: req.user._id,
    course: id,
  });

  if (existingEnrollment) {
    const error = new Error("You are already enrolled in this course");
    error.statusCode = 400;
    throw error;
  }

  if (course.price === 0 || course.price === null) {
    const enrollment = await Enrollment.create({
      student: req.user._id,
      course: id,
      completedSessions: [],
    });

    return {
      message: "Enrolled successfully in free course",
      enrollment,
    };
  }

  if (!cardNumber) {
    const error = new Error("cardNumber is required for paid courses");
    error.statusCode = 400;
    throw error;
  }

  const transaction = await createTransactionService({
    student: req.user._id,
    teacher: course.teacher,
    course: course._id,
    amount: course.price,
    cardNumber,
  });

  if (transaction.status !== "success") {
    const error = new Error("Payment failed");
    error.statusCode = 400;
    throw error;
  }

  const enrollment = await Enrollment.create({
    student: req.user._id,
    course: id,
    completedSessions: [],
  });

  return {
    message: "Payment successful and enrolled successfully",
    transaction,
    enrollment,
  };
};

export const getMyEnrollmentsService = async (studentId) => {
  const enrollments = await Enrollment.find({ student: studentId })
    .populate("course", "title description price category thumbnail teacher")
    .populate("student", "name email role");

  return {
    results: enrollments.length,
    enrollments,
  };
};