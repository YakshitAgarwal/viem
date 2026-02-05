import { privateKeyToAccount } from "viem/accounts";
import dotenv from "dotenv";
import { createWalletClient, http, publicActions } from "viem";
import { arbitrumSepolia } from "viem/chains";
import funJson from "../bin/contracts/Fun.json" with { type: "json" };

dotenv.config();

const { abi, bytecode } = funJson;

const privateKey = process.env.PRIVATE_KEY as `0x${string}`;
const account = privateKeyToAccount(privateKey);

(async () => {
  const client = createWalletClient({
    account,
    chain: arbitrumSepolia,
    transport: http(),
  }).extend(publicActions);

  const hash = await client.deployContract({
    abi,
    bytecode: `0x${bytecode}`,
    args: [100n],
  });

  const { contractAddress } = await client.waitForTransactionReceipt({
    hash,
  });

  if (contractAddress) {
    const x = await client.readContract({
      address: contractAddress,
      abi,
      functionName: "x",
    });
    console.log(x);
  }
})();
