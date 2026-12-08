import courseService from "../services/courses.js";

class CourseController {
  getAll = async (req, res, next) => {
    try {
      res.json(await courseService.getAll());
    } catch (error) {
      next(error);
    }
  };

  getOne = async (req, res, next) => {
    try {
      const course = await courseService.getOne(req.params.id);
      if (!course) return res.status(404).json({ message: "Kurs topilmadi" });
      res.json(course);
    } catch (error) {
      next(error);
    }
  };

  create = async (req, res, next) => {
    try {
      const { category_id, title } = req.body;
      if (!category_id || !title) {
        return res.status(400).json({ message: "category_id va title shart" });
      }
      const course = await courseService.create(req.body);
      res.status(201).json(course);
    } catch (error) {
      next(error);
    }
  };

    update = async (req, res, next) => {
    try {
      const course = await courseService.update(req.params.id, req.body);
      if (!course) return res.status(404).json({ message: "Kurs topilmadi" });
      res.json(course);
    } catch (error) {
      next(error);
    }
  };

  remove = async (req, res, next) => {
    try {
      const course = await courseService.remove(req.params.id);
      if (!course) return res.status(404).json({ message: "Kurs topilmadi" });
      res.json({ message: "O'chirildi", course });
    } catch (error) {
      next(error);
    }
  };
}

export default new CourseController();