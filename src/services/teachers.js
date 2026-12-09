import { BaseService } from "../core/base.service.js";

export default new BaseService("teachers", { label: "Teacher", unique: ["phone"] });
