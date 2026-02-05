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

const contractAddress = "0x5c8c7634081efad2da452d29dc34a45d72280012";

(async () => {
  const client = createWalletClient({
    account,
    chain: arbitrumSepolia,
    transport: http(),
  });

  const contract = await getContract({
    address: contractAddress,
    abi,
    client,
  });

  //   const events = await contract.getEvents.XWasChanged!({
  //     fromBlock: 0n,
  //   });
  //   console.log(events);

  await contract.watchEvent.XWasChanged!({
    onLogs: (logs) => console.log(logs),
  });

  let x = 20n;
  setInterval(async () => {
    await contract.write.changeX!([x]);
    x++;
  }, 5000);
})();
