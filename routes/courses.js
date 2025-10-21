const express = require("express");
const router = express.Router();

// instruction: import the course model
const Course = require("../models/course");

/* 
    instruction: 
    - setup GET /: List all courses (utilize populate() to bring in instructor details)
*/
async function getCourses() {
  const courses = await Course.find().populate("instructor");
  return courses;
}
router.get("/", async (req, res) => {
  const courses = await getCourses();
  res.status(200).send(courses);
});

// instruction: setup GET /:id: Retrieve details of a specific course by its _id (use populate() for instructor details)
async function getCourse(id) {
  const course = await Course.findById(id).populate("instructor");
  return course;
}
router.get("/:id", async (req, res) => {
    const id = req.params.id;
    const product = await getCourse(id);
    res.send(product);
});

// instruction: setup POST /: Add a new course
async function addCourse(
  title,
  instructor,
  startDate,
  endDate,
  subject,
  description,
  enrollmentCount
) {
  const newCourse = new Course({
    title,
    instructor,
    startDate,
    endDate,
    subject,
    description,
    enrollmentCount,
  });
  await newCourse.save();
  return newCourse;
}
router.post("/", async (req, res) => {
  try {
    const title = req.body.title;
    const instructor = req.body.instructor;
    const startDate = req.body.startDate;
    const endDate = req.body.endDate;
    const subject = req.body.subject;
    const description = req.body.description;
    const enrollmentCount = req.body.enrollmentCount;

    if (
      !title ||
      !instructor ||
      !startDate ||
      !endDate ||
      !subject ||
      !description ||
      !enrollmentCount
    ) {
      res.status(400).send({
        message: "All the fields are required",
      });
    }
    res
      .status(200)
      // short hand
      .send(
        await addCourse(
          title,
          instructor,
          startDate,
          endDate,
          subject,
          description,
          enrollmentCount
        )
      );
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// instruction: setup PUT /:id: Modify details of a course by its _id
async function updateCourse(
  id,
  title,
  instructor,
  startDate,
  endDate,
  subject,
  description,
  enrollmentCount
) {
  return await Course.findByIdAndUpdate(
    id,
    {
      title,
      instructor,
      startDate,
      endDate,
      subject,
      description,
      enrollmentCount,
    },
    {
      new: true,
    }
  );
}
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const title = req.body.title;
    const instructor = req.body.instructor;
    const startDate = req.body.startDate;
    const endDate = req.body.endDate;
    const subject = req.body.subject;
    const description = req.body.description;
    const enrollmentCount = req.body.enrollmentCount;

    // check error - make sure all the fields are not empty
    if (
      !title ||
      !instructor ||
      !startDate ||
      !endDate ||
      !subject ||
      !description ||
      !enrollmentCount
    ) {
      res.status(400).send({
        message: "All the fields are required",
      });
    }

    res
      .status(200)
      .send(
        await updateCourse(
          id,
          title,
          instructor,
          startDate,
          endDate,
          subject,
          description,
          enrollmentCount
        )
      );
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// instruction: setup DELETE /:id: Remove a course by its `_id`
async function deleteCourse(id) {
  return await Course.findByIdAndDelete(id);
}
router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;

        await deleteCourse(id);

        res.status(200).send({
            message: `Product with the ID of ${id} has been deleted`,
        });
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: "Unknown error" });
    }
});

// instruction: export the router
module.exports = router;
