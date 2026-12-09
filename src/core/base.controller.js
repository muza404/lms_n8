import { sendError } from "./AppError.js";

// Barcha modullar uchun umumiy controller
export class BaseController {
  constructor(service) {
    this.service = service;
    this.label = service.label;
  }

  create = async (req, res) => {
    try {
      await this.service.create(req.body);
      res.status(201).json({ status: 201, message: `${this.label} created` });
    } catch (err) {
      sendError(res, err, this.label);
    }
  };

  getAll = async (req, res) => {
    try {
      const data = await this.service.getAll(req.query);
      res.status(200).json({ status: 200, count: data.length, data });
    } catch (err) {
      sendError(res, err, this.label);
    }
  };

  getById = async (req, res) => {
    try {
      const data = await this.service.getById(req.params.id);
      if (!data) return res.status(404).json({ status: 404, message: `${this.label} not found` });
      res.status(200).json({ status: 200, data });
    } catch (err) {
      sendError(res, err, this.label);
    }
  };

  update = async (req, res) => {
    try {
      const data = await this.service.update(req.params.id, req.body);
      if (!data) return res.status(404).json({ status: 404, message: `${this.label} not found` });
      res.status(200).json({ status: 200, message: `${this.label} updated` });
    } catch (err) {
      sendError(res, err, this.label);
    }
  };

  delete = async (req, res) => {
    try {
      const data = await this.service.delete(req.params.id);
      if (!data) return res.status(404).json({ status: 404, message: `${this.label} not found` });
      res.status(200).json({ status: 200, message: `${this.label} deleted` });
    } catch (err) {
      if (err.code === "23503") {
        return res.status(409).json({ status: 409, message: `Cannot delete: other records depend on this ${this.label}` });
      }
      sendError(res, err, this.label);
    }
  };
}
