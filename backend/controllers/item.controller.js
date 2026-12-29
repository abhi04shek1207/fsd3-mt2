import Item from "../models/Item.js";
function validate(body) {
  if (!body || !Object.keys(body).length) return "Provide item details.";
  for (const [key, value] of Object.entries(body)) {
    if (
      !Item.schema.paths[key] ||
      ["_id", "createdAt", "updatedAt"].includes(key) ||
      typeof value !== "string" ||
      !value.trim()
    )
      return "Invalid or empty field: " + key;
    if (
      key === "reportDate" &&
      (!/^\d{4}-\d{2}-\d{2}$/.test(value) ||
        isNaN(Date.parse(value)) ||
        new Date(value).toISOString().slice(0, 10) !== value)
    )
      return "Enter a valid date.";
  }
}
export async function create(req, res) {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });
  res.status(201).json(await Item.create({ ...req.body, status: "Open" }));
}
export async function list(req, res) {
  const filter = {};
  for (const key of ["category", "reportType", "status"])
    if (typeof req.query[key] === "string" && req.query[key])
      filter[key] = req.query[key];
  if (typeof req.query.search === "string")
    filter.itemName = new RegExp(
      req.query.search
        .slice(0, 90)
        .replace(/[^a-zA-Z0-9 ]/g, (c) => String.fromCharCode(92) + c),
      "i",
    );
  res.json(
    await Item.find(filter)
      .select("-studentName -rollNumber -contactEmail")
      .sort({ createdAt: -1 })
      .lean(),
  );
}
export async function findItem(req, res, next) {
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ error: "Report not found." });
  req.item = item;
  next();
}
export async function update(req, res) {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });
  req.item.set(req.body);
  res.json(await req.item.save());
}
export async function remove(req, res) {
  await req.item.deleteOne();
  res.sendStatus(204);
}
