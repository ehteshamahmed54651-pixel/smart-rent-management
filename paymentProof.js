export const CONTRACT_ADDRESS = "PASTE_YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE";

export const CONTRACT_ABI = [
    {
        "inputs": [
            { "internalType": "string", "name": "_paymentId", "type": "string" },
            { "internalType": "string", "name": "_tenantName", "type": "string" },
            { "internalType": "string", "name": "_propertyName", "type": "string" },
            { "internalType": "uint256", "name": "_amount", "type": "uint256" },
            { "internalType": "string", "name": "_receiptHash", "type": "string" }
        ],
        "name": "recordPayment",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "string", "name": "_paymentId", "type": "string" }],
        "name": "getPayment",
        "outputs": [
            { "internalType": "string", "name": "paymentId", "type": "string" },
            { "internalType": "string", "name": "tenantName", "type": "string" },
            { "internalType": "string", "name": "propertyName", "type": "string" },
            { "internalType": "uint256", "name": "amount", "type": "uint256" },
            { "internalType": "uint256", "name": "timestamp", "type": "uint256" },
            { "internalType": "string", "name": "receiptHash", "type": "string" },
            { "internalType": "address", "name": "payer", "type": "address" }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];