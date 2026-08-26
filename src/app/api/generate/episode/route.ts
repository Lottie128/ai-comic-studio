import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { project_id, episode_index } = await request.json();
  
  // Generate a job for the episode
  const episodeJobId = `job_ep_${Date.now()}`;
  
  // Insert jobs into DB for each page (status: 'pending')
  // ...
  
  return NextResponse.json({
    success: true,
    episode_job_id: episodeJobId,
    pages_to_generate: 10
  });
}
