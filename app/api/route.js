import data from "./books.json";

export async function GET() {
  return NextResponse.json(data);
}
