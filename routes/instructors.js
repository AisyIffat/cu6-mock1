const express = require("express");
const router = express.Router();

// instruction: import the book model
const Instructor = require("../models/instructor");

// instruction: GET /: List all instructors
const getInstructors = async () => {
  const instructors = await Instructor.find();
  return instructors;
};
router.get("/", async (req, res) => {
  try {
    const categories = await getInstructors();
    res.status(200).send(categories);
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// instruction: setup GET /:id: Get a specific instructor  by its _id
const getInstructor = async (id) => {
  const instructor = await Instructor.findById(id);
  return instructor;
};
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const category = await getInstructor(id);
    res.status(200).send(category);
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// instruction: setup POST /: Add a new instructor
const addNewInstructor = async (
  name,
  qualification,
  profile,
  coursesTaught
) => {
  const newInstructor = new Instructor({
    name,
    qualification,
    profile,
    coursesTaught,
  });
  await newInstructor.save();

  return newInstructor;
};
router.post("/", async (req, res) => {
  try {
    const name = req.body.name;
    const qualification = req.body.qualification;
    const profile = req.body.profile;
    const coursesTaught = req.body.coursesTaught;
    const newCategory = await addNewInstructor(
      name,
      qualification,
      profile,
      coursesTaught
    );
    res.status(200).send(newCategory);
  } catch (error) {
    console.log(error.response.data);
    res.status(400).send({ message: "Unknown error" });
  }
});

// instruction: setup PUT /:id: Update a instructor by its _id
const updateInstructor = async (
  id,
  name,
  qualification,
  profile,
  coursesTaught
) => {
  const updatedInstructor = await Instructor.findByIdAndUpdate(
    id,
    {
      name,
      qualification,
      profile,
      coursesTaught,
    },
    {
      new: true,
    }
  );
  return updatedInstructor;
};
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const name = req.body.name;
    const qualification = req.body.qualification;
    const profile = req.body.profile;
    const coursesTaught = req.body.coursesTaught;
    const updatedCategory = await updateInstructor(
      id,
      name,
      qualification,
      profile,
      coursesTaught
    );
    res.status(200).send(updatedCategory);
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// instruction: setup DELETE /:id: Delete a instructor by its _id
const deleteInstructor = async (id) => {
  return await Instructor.findByIdAndDelete(id);
};
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await deleteInstructor(id);
    res.status(200).send({
      message: `Category #${id} has been deleted`,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// instruction: export the router
module.exports = router;
