import { NextResponse, type NextRequest } from "next/server";
import { resourceRepository } from "@/lib/repositories";
import { isDownloadSourceActive } from "@/lib/utils";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const resource = await resourceRepository.getAnyBySlug(slug);

  if (!resource || resource.status !== "published") {
    return NextResponse.json(
      { error: "Resource not found" },
      { status: 404 }
    );
  }

  const sourceId = request.nextUrl.searchParams.get("source");
  const candidate = sourceId
    ? resource.downloadLinks.find((l) => l.id === sourceId)
    : resource.downloadLinks.find((l) => l.isPrimary) ?? resource.downloadLinks[0];

  if (!candidate || !isDownloadSourceActive(candidate) || !candidate.url) {
    return NextResponse.json(
      {
        status: "unconfigured",
        message: "Download link is a demo placeholder and not configured.",
        slug: resource.slug,
      },
      { status: 409 }
    );
  }

  if (candidate.url.startsWith("/")) {
    return NextResponse.redirect(new URL(candidate.url, request.url));
  }

  return NextResponse.redirect(candidate.url);
}
