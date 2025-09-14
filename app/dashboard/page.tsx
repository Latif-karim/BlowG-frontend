import { TwitterNav } from "@/components/twitter-nav";
import { PostCard } from "@/components/post-card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { mockPosts, Post } from "@/lib/posts";
import { mockUsers } from "@/lib/users";
import { Search } from "lucide-react";
import Link from "next/link";
import { getUser, getPosts, requireAuth } from "@/lib/auth";

export default async function DashboardPage() {
  // const user = await getUser();
  const posts = await getPosts().then((data) => data.results);

  const user = await requireAuth();

  return (
    <div className="min-h-screen bg-background">
      <TwitterNav user={user} />

      {/* Main Content */}
      <div className="ml-64 min-h-screen">
        <div className="max-w-6xl mx-auto flex">
          {/* Main Feed */}
          <div className="flex-1 max-w-2xl border-r border-border">
            {/* Header */}
            <div className="sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border p-4">
              <h1 className="text-xl font-bold">Home</h1>
            </div>

            {/* Tweet Composer */}
            <div className="border-b border-border p-4">
              <div className="flex gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage
                    src={user.avatar_url || "/placeholder.svg"}
                    alt={user.username}
                  />
                  <AvatarFallback>
                    {user.full_name?.charAt(0) || user.username.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-muted-foreground text-xl p-0 h-auto font-normal hover:bg-gray-900/60"
                    asChild
                  >
                    <Link href="/write">What's happening?</Link>
                  </Button>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex gap-4">
                      {/* Tweet options would go here */}
                    </div>
                    <Button
                      className="rounded-full bg-primary hover:bg-primary/90 px-6"
                      asChild
                    >
                      <Link href="/write">Post</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Posts Feed */}
            <div>
              {posts.map((post: Post) => (
                <div
                  key={post.id}
                  className="border-b border-border  transition-colors"
                >
                  <PostCard post={post} />
                </div>
              ))}
            </div>

            {posts.length === 0 && (
              <div className="text-center py-12 px-4">
                <h3 className="text-lg font-semibold mb-2">
                  Welcome to your timeline!
                </h3>
                <p className="text-muted-foreground mb-4">
                  Start following people to see their posts here.
                </p>
                <Button asChild>
                  <Link href="/explore">Explore</Link>
                </Button>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="w-80 p-4 space-y-4">
            {/* Search */}
            <div className="bg-muted rounded-full p-3 flex items-center gap-3">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent border-none outline-none flex-1 text-sm"
              />
            </div>

            {/* What's happening */}
            <div className="bg-muted/50 rounded-2xl p-4">
              <h2 className="text-xl font-bold mb-4">What's happening</h2>
              <div className="space-y-3">
                {[
                  {
                    category: "Trending in Technology",
                    title: "Next.js 15",
                    posts: "42.1K posts",
                  },
                  {
                    category: "Trending",
                    title: "React Server Components",
                    posts: "28.5K posts",
                  },
                  {
                    category: "Technology",
                    title: "TypeScript",
                    posts: "156K posts",
                  },
                ].map((trend, index) => (
                  <div
                    key={index}
                    className="hover:bg-accent/50 p-2 rounded cursor-pointer"
                  >
                    <p className="text-sm text-muted-foreground">
                      {trend.category}
                    </p>
                    <p className="font-bold">{trend.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {trend.posts}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Who to follow */}
            <div className="bg-muted/50 rounded-2xl p-4">
              <h2 className="text-xl font-bold mb-4">Who to follow</h2>
              <div className="space-y-3">
                {mockUsers.slice(1, 3).map((suggestedUser) => (
                  <div
                    key={suggestedUser.id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage
                          src={suggestedUser.avatar_url || "/placeholder.svg"}
                          alt={suggestedUser.username}
                        />
                        <AvatarFallback>
                          {suggestedUser.full_name?.charAt(0) ||
                            suggestedUser.username.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-sm">
                          {suggestedUser.full_name}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          @{suggestedUser.username}
                        </p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-full bg-transparent"
                    >
                      Follow
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
