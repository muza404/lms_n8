import enrollmentService from "../services/enrollments.js";

class EnrollmentController {
  getCoursesByStudent = async (req, res, next) => {
    try {
      const courses = await enrollmentService.getCoursesByStudent(req.params.id);
      res.json(courses);
    } catch (error) {
      next(error);
    }
  };

  create = async (req, res, next) => {
    try {
      const { student_id, course_id } = req.body;
      if (!student_id || !course_id) {
        return res.status(400).json({ message: "student_id va course_id shart" });
      }
      const enrollment = await enrollmentService.create(req.body);
      res.status(201).json(enrollment);
    } catch (error) {
      if (error.code === "23505") {
        return res.status(409).json({ message: "Bu kurs allaqachon sotib olingan" });
      }
      next(error);
    }
  };
}

export default new EnrollmentController();