import Item from "../models/Item.js";
const count = (field, value) => ({
  $sum: { $cond: [{ $eq: ["$" + field, value] }, 1, 0] },
});
export async function stats(req, res) {
  const [data] = await Item.aggregate([
    {
      $group: {
        _id: null,
        totalReports: { $sum: 1 },
        lostItems: count("reportType", "Lost"),
        foundItems: count("reportType", "Found"),
        openReports: count("status", "Open"),
        returnedItems: count("status", "Returned"),
      },
    },
    { $project: { _id: 0 } },
  ]);
  res.json(
    data || {
      totalReports: 0,
      lostItems: 0,
      foundItems: 0,
      openReports: 0,
      returnedItems: 0,
    },
  );
}
