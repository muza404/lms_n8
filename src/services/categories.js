import { BaseService } from "../core/base.service.js";

export default new BaseService("categories", { label: "Category", unique: ["name"] });
