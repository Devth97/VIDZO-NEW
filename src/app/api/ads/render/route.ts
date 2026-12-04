import { userRoute, body } from '@/lib/server/http';
import { after } from 'next/server';
import { createAdJob } from '@/lib/server/ads';
import { drive } from '@/lib/server/jobs';

/** Approves an ad quote: reserves its credits and queues the renders. Progress is read from /api/jobs/<id>. */
export const POST = userRoute(async (req, ctx) => {
  const job = await createAdJob(ctx, await body(req, 2000));
  after(() => drive(job.id));
  return Response.json(job, { status: 202 });
});
