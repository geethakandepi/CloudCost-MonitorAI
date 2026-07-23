export async function getDashboardSummary(req, res) {
  res.status(200).json({
    success: true,
    data: {
      monthlySpend: 18420,
      savingsOpportunity: 3280,
      automationScore: 92,
      requestedBy: {
        id: req.user?._id,
        email: req.user?.email,
      },
    },
  })
}