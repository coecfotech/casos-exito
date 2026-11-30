import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

// Maps Strapi model names to Next.js cache tags
const TAG_MAP: Record<string, string[]> = {
  'footer-navigation': ['footer-navigation'],
  'case-study': ['case-studies'],
  'client-logo': ['client-logos'],
};

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get('secret');

  if (!process.env.REVALIDATION_SECRET || secret !== process.env.REVALIDATION_SECRET) {
    return NextResponse.json({ message: 'Invalid secret' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const model = body.model as string | undefined;
    const tags = model ? TAG_MAP[model] : undefined;

    if (tags?.length) {
      tags.forEach((tag) => revalidateTag(tag));
    } else {
      revalidatePath('/', 'layout');
    }

    return NextResponse.json({ revalidated: true, model: model ?? 'all' });
  } catch {
    revalidatePath('/', 'layout');
    return NextResponse.json({ revalidated: true, model: 'all' });
  }
}
