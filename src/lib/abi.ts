const ABI = [
  {
    inputs: [],
    stateMutability: "nonpayable",
    type: "constructor",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "student",
        type: "address",
      },
      {
        indexed: false,
        internalType: "string",
        name: "cid",
        type: "string",
      },
    ],
    name: "FileAdded",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "student",
        type: "address",
      },
    ],
    name: "StudentRegistered",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "student",
        type: "address",
      },
    ],
    name: "StudentUpdated",
    type: "event",
  },
  {
    inputs: [
      { internalType: "string", name: "_name", type: "string" },
      { internalType: "string", name: "_cid", type: "string" },
      { internalType: "string", name: "_category", type: "string" },
      { internalType: "string", name: "_description", type: "string" },
    ],
    name: "addFile",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "admin",
    outputs: [{ internalType: "address", name: "", type: "address" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getAllStudents",
    outputs: [{ internalType: "address[]", name: "", type: "address[]" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      { internalType: "address", name: "_studentAddress", type: "address" },
    ],
    name: "getFiles",
    outputs: [
      {
        components: [
          { internalType: "string", name: "name", type: "string" },
          { internalType: "string", name: "cid", type: "string" },
          { internalType: "string", name: "category", type: "string" },
          { internalType: "uint256", name: "timestamp", type: "uint256" },
          { internalType: "string", name: "description", type: "string" },
        ],
        internalType: "struct Secure Student Vault.File[]",
        name: "",
        type: "tuple[]",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getMyProfile",
    outputs: [
      { internalType: "string", name: "name", type: "string" },
      { internalType: "string", name: "rollnum", type: "string" },
      { internalType: "string", name: "phone", type: "string" },
      { internalType: "string", name: "dob", type: "string" },
      { internalType: "string", name: "otherInfo", type: "string" },
      { internalType: "uint256", name: "registeredAt", type: "uint256" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "_addr", type: "address" }],
    name: "getStudentPublic",
    outputs: [
      { internalType: "string", name: "name", type: "string" },
      { internalType: "string", name: "rollnum", type: "string" },
      { internalType: "bool", name: "registered", type: "bool" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "_addr", type: "address" }],
    name: "isProfileComplete",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      { internalType: "string", name: "_name", type: "string" },
      { internalType: "string", name: "_rollnum", type: "string" },
      { internalType: "string", name: "_phone", type: "string" },
      { internalType: "string", name: "_dob", type: "string" },
      { internalType: "string", name: "_otherInfo", type: "string" },
    ],
    name: "registerStudent",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      { internalType: "string", name: "_name", type: "string" },
      { internalType: "string", name: "_rollnum", type: "string" },
      { internalType: "string", name: "_phone", type: "string" },
      { internalType: "string", name: "_dob", type: "string" },
      { internalType: "string", name: "_otherInfo", type: "string" },
    ],
    name: "updateStudent",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
] as const;

export default ABI;
