export const runtime = 'edge'


export async function POST(req: Request) {
  const json = await req.json()

  const {address} = json
  if (!address) return new Response("Missing address")
  const url = `https://explorer.galadriel.com/api/v2/addresses/${address}/transactions?filter=from`
  return await fetch(url, {
    headers: {
      // "Content-Type": "application/json",
    },
    method: 'GET',
  })
}

