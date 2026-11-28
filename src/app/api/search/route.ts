import { NextResponse, type NextRequest } from "next/server";
import { searchService } from "@/lib/search/search-service";
import { localeSchema, searchQuerySchema } from "@/lib/validation/schemas";
import type { PlatformKey } from "@/types/catalog";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const localeResult = localeSchema.safeParse(
    searchParams.get("locale") ?? "vi"
  );
  const locale = localeResult.success ? localeResult.data : "vi";

  const queryResult = searchQuerySchema.safeParse({
    q: searchParams.get("q") ?? "",
    type: searchParams.get("type") ?? "all",
    platform: searchParams.get("platform") ?? undefined,
    tag: searchParams.get("tag") ?? undefined,
  });

  if (!queryResult.success) {
    return NextResponse.json(
      { error: "Invalid search parameters" },
      { status: 400 }
    );
  }

  const limitParam = Number(searchParams.get("limit") ?? "0");
  const limitPerGroup =
    Number.isFinite(limitParam) && limitParam > 0
      ? Math.min(limitParam, 20)
      : undefined;

  const results = await searchService.search(queryResult.data.q, locale, {
    type: queryResult.data.type,
    platform: queryResult.data.platform as PlatformKey | undefined,
    tag: queryResult.data.tag,
    limitPerGroup,
  });

  return NextResponse.json(results);
}
