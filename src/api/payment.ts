export async function getTransactionDetails(tx: string) {
  return {
    plan: "Pro",
    billingCycle: "monthly",
    amount: 49900,
    nextBilling: new Date().toISOString(),
    paymentId: "pay_test_123",
  };
}
