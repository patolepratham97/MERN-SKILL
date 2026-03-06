import Instructor from "../models/Instructor.js";

export async function getAllInstructors(req, res) {
  try {
    const instructors = await Instructor.find().sort({createdAt:-1})
    res.status(200).json(instructors);
  } catch (error) {
    console.error("Error in getAllInstructors", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getInstructorById(req, res) {
  try {
    const instructor = await Instructor.findById(req.params.id);
    if (!instructor) return res.status(404).json({ message: "Instructor not found" });
    res.status(200).json(instructor);
  } catch (error) {
    console.error("Error in getInstructorById", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function createInstructor(req, res) {
  try {
    const {name,emailId,mobileNumber,skillProvided,availability,cost,experienceYears,description} = req.body;
    if (!name || !emailId || !mobileNumber || !skillProvided || !availability || !cost || !experienceYears || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const instructor = new Instructor({name, emailId, mobileNumber, skillProvided, availability, cost, experienceYears, description});
    const savedInstructor = await instructor.save();
    res.status(201).json(savedInstructor);
  } catch (error) {
    console.error("Error in createInstructor", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function updateInstructor(req, res) {
  try {
    const {name,emailId,mobileNumber,skillProvided,availability,cost,experienceYears,description}=req.body
    const updatedInstructor = await Instructor.findByIdAndUpdate(req.params.id, {name,emailId,mobileNumber,skillProvided,availability,cost,experienceYears,description}, { new: true } );
    if (!updatedInstructor) return res.status(404).json({ message: "Instructor not found" });
    res.status(200).json(updatedInstructor);
  } catch (error) {
    console.error("Error in updateInstructor", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function deleteInstructor(req, res) {
  try {
    const deletedInstructor = await Instructor.findByIdAndDelete(req.params.id);
    if (!deletedInstructor) return res.status(404).json({ message: "Instructor not found" });
    res.status(200).json({ message: "Instructor deleted successfully" });
  } catch (error) {
    console.error("Error in deleteInstructor", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
