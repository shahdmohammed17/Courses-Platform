import Course from "./course.model.js";

export const createCourseService = async (req) => {
  const { title, description, price, category } = req.body;

  const course = await Course.create({
    title,
    description,
    price,
    category,
    teacher: req.user._id,
    thumbnail: req.file ? req.file.path : null,
  });

  return {
    message: "Course created successfully",
    course,
  };
};


export const getAllCoursesService = async (req) => {
  const { q, category, isFree, page = 1, limit = 10 } = req.query;

  const query = {};

  if (q) {
    query.$or = [
      { title: { $regex: q, $options: "i" } },
      { description: { $regex: q, $options: "i" } },
    ];
  }

  if (category) {
    query.category = category;
  }

  if (isFree === "true") {
    query.price = 0;
  }

  if (isFree === "false") {
    query.price = { $gt: 0 };
  }

  const courses = await Course.find(query)
    .populate("teacher", "name email")
    .skip((page - 1) * limit)
    .limit(Number(limit));

  return {
    page: Number(page),
    results: courses.length,
    courses,
  };
};

export const getCourseByIdService = async (id) => {
  const course = await Course.findById(id).populate(
    "teacher",
    "name email"
  );

  if (!course) {
    throw new Error("Course not found");
  }

  return course;
};

export const updateCourseService = async (req) => {
  const { id } = req.params;

  const course = await Course.findById(id);
  if (!course) {
    throw new Error("Course not found");
  }


  if (course.teacher.toString() !== req.user._id.toString()) {
    throw new Error("You are not allowed to update this course");
  }

  Object.assign(course, req.body);

  if (req.file) {
    course.thumbnail = req.file.path;
  }

  await course.save();

  return {
    message: "Course updated successfully",
    course,
  };
};

export const deleteCourseService = async (req) => {
  const { id } = req.params;

  const course = await Course.findById(id);
  if (!course) {
    throw new Error("Course not found");
  }

  if (course.teacher.toString() !== req.user._id.toString()) {
    throw new Error("You are not allowed to delete this course");
  }

  await course.deleteOne();

  return {
    message: "Course deleted successfully",
  };
};

export const getMyCoursesService = async (userId) => {
  const courses = await Course.find({ teacher: userId });

  return {
    results: courses.length,
    courses,
  };
};