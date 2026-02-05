import { privateKeyToAccount } from "viem/accounts";
import dotenv from "dotenv";
import { createPublicClient, http } from "viem";
import { arbitrumSepolia } from "viem/chains";
import { formatEther } from "viem";

dotenv.config();

const privateKey = process.env.PRIVATE_KEY as `0x${string}`; //generated private key randomly in the terminal
//1) node
//2) require("crypto").randomBytes(32).toString("hex") => returns a 32 bytes hexadecimal string
//3) add 0x infront of the key
const account = privateKeyToAccount(privateKey);

(async () => {
  const client = createPublicClient({
    chain: arbitrumSepolia,
    transport: http(process.env.API_URL),
  });

  const balance = await client.getBalance({
    address: account.address,
  });

  const nonce = await client.getTransactionCount({
    address: account.address,
  });

  console.log(formatEther(balance));
  console.log(nonce);
  console.log(account.address);
})();
