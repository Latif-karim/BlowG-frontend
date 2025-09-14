import { type NextRequest, NextResponse } from "next/server";
import { getUser, getAccessToken, isFollowing } from "@/lib/auth";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/";

export async function POST(
  request: NextRequest,
  { params }: { params: { username: string } }
) {
  try {
    const currentUser = await getUser();
    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // In a real app, you'd toggle follow status in database
    const res = await axios.post(
      `${API_URL}blog/follow-unfollow/${params.username}/`,
      {},
      {
        headers: { Authorization: `Bearer ${await getAccessToken()}` },
      }
    );

    // For demo, we'll just toggle the follow status
    const is_following = await isFollowing(params.username);

    return NextResponse.json({
      following: is_following,
      message: is_following
        ? `You are now following @${params.username}`
        : `You unfollowed @${params.username}`,
    });
  } catch (error) {
    console.error("Error toggling follow:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
