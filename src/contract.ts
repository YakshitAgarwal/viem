import { privateKeyToAccount } from "viem/accounts";
import dotenv from "dotenv";
import {
  createWalletClient,
  getContract,
  http,
  publicActions,
  type Abi,
} from "viem";
import { arbitrumSepolia } from "viem/chains";
import funJson from "../bin/contracts/Fun.json" with { type: "json" };

dotenv.config();

const abi = funJson.abi as Abi;
const bytecode = funJson.bytecode as `0x${string}`;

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
    const contract = getContract({
      abi,
      address: contractAddress,
      client,
    });

    const x = await contract.read.x!();
    console.log("before:", x);

    const writeHash = await contract.write.changeX!([135n]);

    await client.waitForTransactionReceipt({
      hash: writeHash,
    });

    const x2 = await contract.read.x!();
    console.log("after:", x2);

    console.log({ contractAddress });
    // const x = await client.readContract({
    //   address: contractAddress,
    //   abi,
    //   functionName: "x",
    // });
    // console.log(x);

    // const writeHash = await client.writeContract({
    //   address: contractAddress,
    //   abi,
    //   functionName: "changeX",
    //   args: [122n],
    // });

    // await client.waitForTransactionReceipt({
    //   hash: writeHash,
    // });

    // const x2 = await client.readContract({
    //   address: contractAddress,
    //   abi,
    //   functionName: "x",
    // });
    // console.log(x2);
  }
})();
