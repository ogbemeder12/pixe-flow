export const getBalance = () => {
    const stored = localStorage.getItem("balance");
    return stored ? parseFloat(stored) : 11315358;
};

export const setBalance = (amount: number) => {
    localStorage.setItem("balance", amount.toString());
};

export const saveTransaction = (data: any) => {
    localStorage.setItem("lastTransaction", JSON.stringify(data));
};

export const getLastTransaction = () => {
    const data = localStorage.getItem("lastTransaction");
    return data ? JSON.parse(data) : null;
};