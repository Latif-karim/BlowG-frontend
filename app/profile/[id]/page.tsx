import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { ProfileHeader } from "@/components/profile-header";
import { ProfileTabs } from "@/components/profile-tabs";
import { getUser, getUserProfile, isFollowing, getPosts } from "@/lib/auth";
import { mockUsers } from "@/lib/users";
import { get } from "http";
import { Post } from "@/lib/posts";

interface ProfilePageProps {
  params: { id: string };
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const is_following = await isFollowing(params.id);
  const d: Post[] = await getPosts().then((data) => data.results);
  const posts = d.filter((d) => d.author.id == params.id);
  console.log("posts", posts);
  const owner = await getUser();
  const currentUser = await getUserProfile(params.id);

  if (!currentUser) {
    notFound();
  }

  const isOwnProfile = Number(owner?.id) === Number(params.id);

  // In a real app, you'd fetch follow status from API
  const profileWithFollowStatus = {
    ...currentUser,
    is_following: currentUser && !isOwnProfile ? is_following : false,
  };

  console.log("profile status", isOwnProfile);

  return (
    <div className="min-h-screen bg-background">
      <Header user={currentUser} />

      <main className="container py-8 max-w-4xl px-8">
        <div className="space-y-8">
          <ProfileHeader
            profile={profileWithFollowStatus}
            isOwnProfile={isOwnProfile}
          />
          <ProfileTabs id={params.id} user={currentUser} posts={posts} />
        </div>
      </main>
    </div>
  );
}
