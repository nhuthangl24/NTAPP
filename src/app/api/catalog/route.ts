import { NextResponse, type NextRequest } from "next/server";
import { resourceRepository } from "@/lib/repositories";
import {
  resourceSectionSchema,
  sortOptionSchema,
} from "@/lib/validation/schemas";
import type { PlatformKey, ResourceCategoryKey } from "@/types/catalog";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const rawSection = searchParams.get("section");
  const sectionResult = rawSection
    ? resourceSectionSchema.safeParse(rawSection)
    : null;

  if (sectionResult && !sectionResult.success) {
    return NextResponse.json(
      { error: "Invalid catalog section" },
      { status: 400 }
    );
  }

  const sortResult = sortOptionSchema.safeParse(
    searchParams.get("sort") ?? "updated"
  );

  const items = await resourceRepository.list({
    section: sectionResult?.success ? sectionResult.data : undefined,
    category: (searchParams.get("category") ?? undefined) as
      | ResourceCategoryKey
      | undefined,
    platform: (searchParams.get("platform") ?? undefined) as
      | PlatformKey
      | undefined,
    tag: searchParams.get("tag") ?? undefined,
    sort: sortResult.success ? sortResult.data : "updated",
  });

  return NextResponse.json({
    total: items.length,
    items,
  });
}
