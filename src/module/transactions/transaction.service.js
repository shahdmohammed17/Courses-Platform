import Transaction from "./transaction.model.js";

export const createTransactionService = async ({
  student,
  teacher,
  course,
  amount,
  cardNumber,
}) => {
  const transaction = await Transaction.create({
    student,
    teacher,
    course,
    amount,
    cardNumber,
    status: "success",
  });

  return transaction;
};