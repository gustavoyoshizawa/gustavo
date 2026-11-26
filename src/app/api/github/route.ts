import { NextResponse } from "next/server";

export const revalidate = 3600; // Cache on server for 1 hour

export async function GET() {
  try {
    const username = "gustavoyoshizawa";
    const headers: HeadersInit = {
      "User-Agent": "Portfolio-NextJS-App",
      Accept: "application/vnd.github.v3+json",
      ...(process.env.GITHUB_TOKEN
        ? { Authorization: `token ${process.env.GITHUB_TOKEN}` }
        : {}),
    };

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(
        { error: "Failed to fetch data from GitHub API" },
        { status: 502 }
      );
    }

    const user = await userRes.json();
    const repos = await reposRes.json();

    interface GitHubRawRepo {
      id: number;
      name: string;
      full_name: string;
      html_url: string;
      description: string | null;
      stargazers_count: number;
      forks_count: number;
      language: string | null;
      updated_at: string;
      created_at: string;
      topics?: string[];
    }

    const formattedRepos = repos.map((repo: GitHubRawRepo) => ({
      id: repo.id,
      name: repo.name,
      fullName: repo.full_name,
      htmlUrl: repo.html_url,
      description: repo.description,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language,
      updatedAt: repo.updated_at,
      createdAt: repo.created_at,
      topics: repo.topics || [],
    }));

    return NextResponse.json({
      user: {
        publicRepos: user.public_repos,
        followers: user.followers,
        following: user.following,
        avatarUrl: user.avatar_url,
        updatedAt: user.updated_at,
      },
      repos: formattedRepos,
    });
  } catch (error) {
    console.error("GitHub API Route Handler Error:", error);
    return NextResponse.json(
      { error: "Failed to process GitHub request" },
      { status: 500 }
    );
  }
}
