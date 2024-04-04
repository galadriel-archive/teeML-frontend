"use client"

import {FONT} from "@/fonts/fonts";
import {useEffect, useRef, useState} from "react";
import {AiOutlineLoading3Quarters} from "react-icons/ai";
import {Checkmark, DownArrow, UpArrow} from "@/components/Icons";

interface Transaction {
  hash: string
  time: string
}

export const Verification = () => {

  let [isLoading, setIsLoading] = useState<boolean>(false)
  let [transactions, setTransactions] = useState<Transaction[]>([])

  let [openedTransaction, setOpenedTransaction] = useState<number | undefined>()

  const effectRan = useRef(false)
  useEffect(() => {
    if (!effectRan.current) {
      effectRan.current = true;
      if (!transactions.length && !isLoading) {
        getTransactions()
        // verifyAttestationDoc(
        //   "hEShATgioFkQ7qlpbW9kdWxlX2lkeCdpLTBlYTc0MzAxMDZiNmEwZmMyLWVuYzAxOGU0MTM0ZTIzMDZiYzZmZGlnZXN0ZlNIQTM4NGl0aW1lc3RhbXAbAAABjkE28bRkcGNyc7AAWDCzojPoodJoJFV3dkPVp5PJ0jF1Tr2J6P/BSweiHaDeB5IHY+h/jMbrOm02K+609UEBWDBSuRl1ThZD9AJ+7ujsOcxKLLkxcj3gyTzlzI1AdGfcQwLoZJDAHA11Ws/hDb9ldUYCWDA791ZXUexYZb5BIhxi/H5pQpoNmiGakbqFj9Sy+jH6xsxBbV7KKcyUBag3SciW5JQDWDA+jwsZW8BFVwl/647RCGDsI96FhutysNLKPH27NKZlAP/FuxIsJBGIu+7r3n3EG9cEWDBi8xXq4pKGLRY/8D3xz+whAmOM/XJu6c2P//9zgRj0AK88dXYo8LSFxAYUPqT33WwFWDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGWDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHWDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIWDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJWDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKWDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALWDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMWDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANWDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOWDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPWDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABrY2VydGlmaWNhdGVZAoUwggKBMIICB6ADAgECAhABjkE04jBrxgAAAABl9AXfMAoGCCqGSM49BAMDMIGRMQswCQYDVQQGEwJVUzETMBEGA1UECAwKV2FzaGluZ3RvbjEQMA4GA1UEBwwHU2VhdHRsZTEPMA0GA1UECgwGQW1hem9uMQwwCgYDVQQLDANBV1MxPDA6BgNVBAMMM2ktMGVhNzQzMDEwNmI2YTBmYzIuZXUtY2VudHJhbC0xLmF3cy5uaXRyby1lbmNsYXZlczAeFw0yNDAzMTUwODI1MDBaFw0yNDAzMTUxMTI1MDNaMIGWMQswCQYDVQQGEwJVUzETMBEGA1UECAwKV2FzaGluZ3RvbjEQMA4GA1UEBwwHU2VhdHRsZTEPMA0GA1UECgwGQW1hem9uMQwwCgYDVQQLDANBV1MxQTA/BgNVBAMMOGktMGVhNzQzMDEwNmI2YTBmYzItZW5jMDE4ZTQxMzRlMjMwNmJjNi5ldS1jZW50cmFsLTEuYXdzMHYwEAYHKoZIzj0CAQYFK4EEACIDYgAEojfkA2z+OOOdPwYMlYvzvytwUo1Ty0NP5wrxy8FcqTk4I4WNmMYaKp9UtLh5yIt8jU3QpcUpV9iuGzH10F/mwrpq1aptCGSmBrMCCmLJ3etco6aeBcDerT5QoM18u1ESox0wGzAMBgNVHRMBAf8EAjAAMAsGA1UdDwQEAwIGwDAKBggqhkjOPQQDAwNoADBlAjEA0CnfuIi+7BScnz0xgMDKhKZmHVMnKNpKFbpRWa4LFr+H3KrH+eGxyNjxSLGpt6ttAjBK4zXIg3e3+Kxl1W+FRckFGvMr3oqgV1OXZNXZE3n/m9WsQwcNGsBDXBTGGhlKjP5oY2FidW5kbGWEWQIVMIICETCCAZagAwIBAgIRAPkxdWgbkK/hHUbMtOTn+FYwCgYIKoZIzj0EAwMwSTELMAkGA1UEBhMCVVMxDzANBgNVBAoMBkFtYXpvbjEMMAoGA1UECwwDQVdTMRswGQYDVQQDDBJhd3Mubml0cm8tZW5jbGF2ZXMwHhcNMTkxMDI4MTMyODA1WhcNNDkxMDI4MTQyODA1WjBJMQswCQYDVQQGEwJVUzEPMA0GA1UECgwGQW1hem9uMQwwCgYDVQQLDANBV1MxGzAZBgNVBAMMEmF3cy5uaXRyby1lbmNsYXZlczB2MBAGByqGSM49AgEGBSuBBAAiA2IABPwCVOumCMHzaHDimtqQvkY4MpJzbolL//Zy2YlES1BR5TSksfbb48C8WBoyt7F2Bw7eEtaaP+ohG2bnUs990d0JX28TcPQXCEPZ3BABIeTPYwEoCWZEh8l5YoQwTcU/9KNCMEAwDwYDVR0TAQH/BAUwAwEB/zAdBgNVHQ4EFgQUkCW1DdkFR+eWw5b6cp3PmanfS5YwDgYDVR0PAQH/BAQDAgGGMAoGCCqGSM49BAMDA2kAMGYCMQCjfy+Rocm9Xue4YnwWmNJVA44fA0P5W2OpYow9OYCVRaEevL8uO1XYru5xtMPWrfMCMQCi85sWBbJwKKXdS6BptQFuZbT73o/gBh1qUxl/nNr12UO8Yfwr6wPLb+6NIwLz3/ZZAsUwggLBMIICR6ADAgECAhBhV7deThiwxfDV/hyrdpFaMAoGCCqGSM49BAMDMEkxCzAJBgNVBAYTAlVTMQ8wDQYDVQQKDAZBbWF6b24xDDAKBgNVBAsMA0FXUzEbMBkGA1UEAwwSYXdzLm5pdHJvLWVuY2xhdmVzMB4XDTI0MDMxNDA3MzI1NVoXDTI0MDQwMzA4MzI1NVowZzELMAkGA1UEBhMCVVMxDzANBgNVBAoMBkFtYXpvbjEMMAoGA1UECwwDQVdTMTkwNwYDVQQDDDA4YmI0ZGQ5ODY2ZjU4OGFkLmV1LWNlbnRyYWwtMS5hd3Mubml0cm8tZW5jbGF2ZXMwdjAQBgcqhkjOPQIBBgUrgQQAIgNiAATiYXECSqCCDApWg2D0tpUJ5m/CVIXGyozYwoKJdM3I5VK2hlmaTPXK1vnBAW3wfZqRp2tLRqVP34VrnESZ8hQLlYP8tOdeOKgRlABTXvRxiG3faSxDeEPNcFf2JNvGV3ijgdUwgdIwEgYDVR0TAQH/BAgwBgEB/wIBAjAfBgNVHSMEGDAWgBSQJbUN2QVH55bDlvpync+Zqd9LljAdBgNVHQ4EFgQUmO302nXP5rIbNgmliEANW0LXgyUwDgYDVR0PAQH/BAQDAgGGMGwGA1UdHwRlMGMwYaBfoF2GW2h0dHA6Ly9hd3Mtbml0cm8tZW5jbGF2ZXMtY3JsLnMzLmFtYXpvbmF3cy5jb20vY3JsL2FiNDk2MGNjLTdkNjMtNDJiZC05ZTlmLTU5MzM4Y2I2N2Y4NC5jcmwwCgYIKoZIzj0EAwMDaAAwZQIwFjrtDn4MTUSPwPqMtqgsgOkhV64LcPynsDaYjDZExF5HyjWvdJ0GyqFVhzL1aEbDAjEAsCP/lQN2wEYd4JGdnjw0nIS5mvtKaEgZsuQ+bM6rcEBk+Has3RPzFQ7U1mfLmYMUWQMkMIIDIDCCAqagAwIBAgIQD/D/LLU4H8dFUW+cv70fRzAKBggqhkjOPQQDAzBnMQswCQYDVQQGEwJVUzEPMA0GA1UECgwGQW1hem9uMQwwCgYDVQQLDANBV1MxOTA3BgNVBAMMMDhiYjRkZDk4NjZmNTg4YWQuZXUtY2VudHJhbC0xLmF3cy5uaXRyby1lbmNsYXZlczAeFw0yNDAzMTQxODEwMTNaFw0yNDAzMjAxMzEwMTNaMIGMMT8wPQYDVQQDDDYzYTZkYzRhMzgxZWJkODc3LnpvbmFsLmV1LWNlbnRyYWwtMS5hd3Mubml0cm8tZW5jbGF2ZXMxDDAKBgNVBAsMA0FXUzEPMA0GA1UECgwGQW1hem9uMQswCQYDVQQGEwJVUzELMAkGA1UECAwCV0ExEDAOBgNVBAcMB1NlYXR0bGUwdjAQBgcqhkjOPQIBBgUrgQQAIgNiAARuhadYv9SkZzSP8fNakGdRiw7RsjsgrzNss62yon87+3z0JvrAu/mm2gGDe+UtBefSaVKeZK8FMScq0YgImktQ1Uvnz4lp8+eL9mNRVOG6batm6uN6bhEx/l9uBS2ILw6jgfAwge0wEgYDVR0TAQH/BAgwBgEB/wIBATAfBgNVHSMEGDAWgBSY7fTadc/mshs2CaWIQA1bQteDJTAdBgNVHQ4EFgQUzxPh/ScETP1qsKEYPdTCANOFkucwDgYDVR0PAQH/BAQDAgGGMIGGBgNVHR8EfzB9MHugeaB3hnVodHRwOi8vY3JsLWV1LWNlbnRyYWwtMS1hd3Mtbml0cm8tZW5jbGF2ZXMuczMuZXUtY2VudHJhbC0xLmFtYXpvbmF3cy5jb20vY3JsL2Q5ZjhmZTdjLTBiYjgtNGU4Zi1iN2Y4LWJiNGI3OTM0N2VlZC5jcmwwCgYIKoZIzj0EAwMDaAAwZQIxAMRdrH+GFS9YWjdbC+KdpdL9WlJ6AAgeICeQEvqcqhM5Z+luy/Bv0QdhsbG+YrSiXAIwV8UR5evFPSqSjQ7u/ORyYyS3uJsLW57oEVop41mFXJ3Bh/V2jorqeu36ckz6hq5kWQKJMIIChTCCAgugAwIBAgIVAMy1gcwZr8pFOZXIOSNdr4+EOMvVMAoGCCqGSM49BAMDMIGMMT8wPQYDVQQDDDYzYTZkYzRhMzgxZWJkODc3LnpvbmFsLmV1LWNlbnRyYWwtMS5hd3Mubml0cm8tZW5jbGF2ZXMxDDAKBgNVBAsMA0FXUzEPMA0GA1UECgwGQW1hem9uMQswCQYDVQQGEwJVUzELMAkGA1UECAwCV0ExEDAOBgNVBAcMB1NlYXR0bGUwHhcNMjQwMzE0MjIwOTU1WhcNMjQwMzE1MjIwOTU1WjCBkTELMAkGA1UEBhMCVVMxEzARBgNVBAgMCldhc2hpbmd0b24xEDAOBgNVBAcMB1NlYXR0bGUxDzANBgNVBAoMBkFtYXpvbjEMMAoGA1UECwwDQVdTMTwwOgYDVQQDDDNpLTBlYTc0MzAxMDZiNmEwZmMyLmV1LWNlbnRyYWwtMS5hd3Mubml0cm8tZW5jbGF2ZXMwdjAQBgcqhkjOPQIBBgUrgQQAIgNiAASX+99dkwc4YonS96tFbXyJwM8VCjo7+YeGrVCIzcUyHZaHgMfKpo7XsGf718VB9QUIJeNGRFCIwcfzqilznl5SMx4A58VCtfcqsm4VVTvhD7bfK2BoMOMEnfW8iaLFseejJjAkMBIGA1UdEwEB/wQIMAYBAf8CAQAwDgYDVR0PAQH/BAQDAgIEMAoGCCqGSM49BAMDA2gAMGUCMQC+TazW2emRhe7YFiqgqh8gNFbJrDmFYqtkJrYQxm62xEC4SbtfjlS0nLfl69WfwfQCMEYoxQQRfnf0Rn4zuIl6MoefmjsHJA67h8wJHmTa0S+u5wXkwq1IFBAwK6q7eEyAjGpwdWJsaWNfa2V5VMAalDlkk3pkKyI8QUoFpwc4VTGvaXVzZXJfZGF0YfZlbm9uY2X2WGCmr1llgEGrMyPTXcq7ZkMrLDm8MCgyk0wB4nbspftqqgE3rbMc7W/q8NNwDP8FWnxWjH3l+IN+fCXakvh6V2IlfZrDWf/5eLQRwSvPntbYhcIg78T/2lZBX69qBfgAGfE=",
        //   ["b3a233e8a1d2682455777643d5a793c9d231754ebd89e8ffc14b07a21da0de07920763e87f8cc6eb3a6d362beeb4f541"],
        //   "-----BEGIN CERTIFICATE-----\n" +
        //   "MIICETCCAZagAwIBAgIRAPkxdWgbkK/hHUbMtOTn+FYwCgYIKoZIzj0EAwMwSTEL\n" +
        //   "MAkGA1UEBhMCVVMxDzANBgNVBAoMBkFtYXpvbjEMMAoGA1UECwwDQVdTMRswGQYD\n" +
        //   "VQQDDBJhd3Mubml0cm8tZW5jbGF2ZXMwHhcNMTkxMDI4MTMyODA1WhcNNDkxMDI4\n" +
        //   "MTQyODA1WjBJMQswCQYDVQQGEwJVUzEPMA0GA1UECgwGQW1hem9uMQwwCgYDVQQL\n" +
        //   "DANBV1MxGzAZBgNVBAMMEmF3cy5uaXRyby1lbmNsYXZlczB2MBAGByqGSM49AgEG\n" +
        //   "BSuBBAAiA2IABPwCVOumCMHzaHDimtqQvkY4MpJzbolL//Zy2YlES1BR5TSksfbb\n" +
        //   "48C8WBoyt7F2Bw7eEtaaP+ohG2bnUs990d0JX28TcPQXCEPZ3BABIeTPYwEoCWZE\n" +
        //   "h8l5YoQwTcU/9KNCMEAwDwYDVR0TAQH/BAUwAwEB/zAdBgNVHQ4EFgQUkCW1DdkF\n" +
        //   "R+eWw5b6cp3PmanfS5YwDgYDVR0PAQH/BAQDAgGGMAoGCCqGSM49BAMDA2kAMGYC\n" +
        //   "MQCjfy+Rocm9Xue4YnwWmNJVA44fA0P5W2OpYow9OYCVRaEevL8uO1XYru5xtMPW\n" +
        //   "rfMCMQCi85sWBbJwKKXdS6BptQFuZbT73o/gBh1qUxl/nNr12UO8Yfwr6wPLb+6N\n" +
        //   "IwLz3/Y=\n" +
        //   "-----END CERTIFICATE-----"
        // ).then(r => console.log(r))
      }
    }
  }, [])

  const getTransactions = async () => {
    setIsLoading(true)
    try {
      const res = await fetch(
        "/api/contract",
        {
          body: JSON.stringify({
            address: process.env.NEXT_PUBLIC_ORACLE_ACCOUNT_ADDRESS
          }),
          method: "POST"
        }
      )
      const resJson = await res.json()
      if (resJson && resJson.items) {
        const queriedTransactions: Transaction[] = []
        resJson.items.forEach((i: any) => {
          if (i.to?.is_contract) {
            queriedTransactions.push({
              hash: i.hash,
              time: formatDateString(i.timestamp),
            })
          }
        })
        setTransactions(queriedTransactions)
      }
    } catch (e) {
      console.log(e)
    }
    setIsLoading(false)
  }

  function formatDateString(dateString: string): string {
    const date = new Date(dateString);

    // Padding function to add leading zeros if necessary
    const pad = (num: number) => num.toString().padStart(2, '0');

    const hours = pad(date.getUTCHours());
    const minutes = pad(date.getUTCMinutes());
    const day = pad(date.getUTCDate());

    // Array of month names
    const months = ["January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"];
    const month = months[date.getUTCMonth()]; // getUTCMonth() returns 0 for January, 1 for February, etc.

    return `${hours}:${minutes} ${day} ${month}`;
  }

  const onOpenTransaction = (i: number): void => {
    setOpenedTransaction(i)
  }

  const getSlicedTxHash = (hash: string): string => {
    return `${hash.slice(0, 12)}...${hash.slice(-4)}`
  }

  return (
    <div className="w-full pb-20">
      <div className="w-full md:p-6 md:pr-12 bg-[#2B2B2B] text-[#F8F8F8]">
        <div
          className={"p-6 md:p-0 text-3xl " + FONT.className}
        >
          Recent txs with verified attestation
        </div>
        <div className="w-full min-h-[300px] pt-8 pl-1 md:pl-6 flex flex-col gap-6 max-h-[200px] overflow-y-auto">
          {isLoading && <div className="w-full pt-20">
            <AiOutlineLoading3Quarters className="animate-spin size-4 h-24 w-24 mx-auto"/>
          </div>}
          {transactions.map((t, i) =>
            <div
              key={`tx-${i}`}
              className={"bg-[#393939] flex flex-col gap-4 " + (openedTransaction === i ? "" : "cursor-pointer")}
              onMouseLeave={() => setOpenedTransaction(undefined)}
            >
              <div
                className="flex flex-col md:flex-row p-4 md:p-6 justify-between w-full cursor-pointer"
                onClick={() => {
                  openedTransaction === i ? setOpenedTransaction(undefined) : setOpenedTransaction(i)
                }}
              >
                <div className="flex flex-row gap-4">
                  <Checkmark/>
                  <div className="hidden md:flex">
                    {getSlicedTxHash(t.hash)}
                  </div>
                  <div className="flex md:hidden">
                    {t.hash.slice(0, 8)}...{t.hash.slice(-4)}
                  </div>
                </div>
                <div className="hidden md:block text-[#7A7A7A]">
                  {t.time}
                </div>
                <div className="flex flex-row justify-between md:hidden pt-3 text-[#7A7A7A]">
                  <div>
                    {openedTransaction === i ?
                      <UpArrow/>
                      :
                      <DownArrow/>
                    }
                  </div>
                  <div>
                    {t.time}
                  </div>
                </div>
              </div>
              {openedTransaction === i &&
                <div className="w-full pb-6 px-6 md:px-20 flex flex-col gap-6">
                  <div className="w-full flex flex-col gap-1">
                    <div>
                      see transaction:
                    </div>
                    <div className="md:pl-10">
                      <a
                        href={`https://explorer.galadriel.com/tx/${t.hash}`}
                        target="_blank"
                        className="text-[#5494FF] underline break-all"
                      >
                        explorer.galadriel.com/tx/{getSlicedTxHash(t.hash)}
                      </a>
                    </div>
                  </div>
                  <div className="w-full flex flex-col gap-1">
                    <div>
                      to verify tx attestation:
                    </div>
                    <div className="md:pl-10">
                      <a
                        href="https://github.com/galadriel-ai/teeML/tree/main/verify"
                        target="_blank"
                        className="text-[#5494FF] underline"
                      >
                        github.com/galadriel-ai/teeML/tree/main/verify
                      </a>
                    </div>
                  </div>
                </div>
              }
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
