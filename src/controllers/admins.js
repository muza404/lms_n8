import adminService from "../services/admins.js";

class AdminController {
  getAll = async (req, res, next) => {
    try {
      const admins = await adminService.getAll();
      res.json(admins);
    } catch (error) {
      next(error);
    }
  };

  getOne = async (req, res, next) => {
    try {
      const admin = await adminService.getOne(req.params.id);
      if (!admin) return res.status(404).json({ message: "Admin topilmadi" });
      res.json(admin);
    } catch (error) {
      next(error);
    }
  };

  create = async (req, res, next) => {
    try {
      const { full_name, email, password } = req.body;
      if (!full_name || !email || !password) {
        return res.status(400).json({ message: "Barcha maydonlarni to'ldiring" });
      }
      const admin = await adminService.create(req.body);
      res.status(201).json(admin);
    } catch (error) {
      next(error);
    }
  };

  remove = async (req, res, next) => {
    try {
      const admin = await adminService.remove(req.params.id);
      if (!admin) return res.status(404).json({ message: "Admin topilmadi" });
      res.json({ message: "O'chirildi", admin });
    } catch (error) {
      next(error);
    }
  };
}

export default new AdminController();