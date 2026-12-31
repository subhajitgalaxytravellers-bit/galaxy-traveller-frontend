'use client';
import { Reveal } from '@/components/common/Reveal';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import Image from 'next/image';
import { formatDate } from '@/lib/date';
import { useRouter } from 'next/navigation';
import { sanitizeGCSUrl } from '@/lib/sanitizeUrl';

const blogPost = [
  {
    id: 1,
    title: '10 Essential Tips for First-Time Travelers',
    excerpt:
      'Planning your first international trip? Here are the must-know tips to make your journey smooth and memorable.',
    image:
      'https://images.unsplash.com/photo-1500048993959-dc5b3c1b56d6?auto=format&fit=crop&w=1600&q=80',
    category: 'Travel Tips',
    author: 'Sarah Mitchell',
    date: 'Nov 15, 2025',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'Best Adventure Destinations for 2025',
    excerpt:
      'Discover the most thrilling locations for adrenaline junkies and adventure seekers around the globe.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
    category: 'Adventure',
    author: 'Mike Johnson',
    date: 'Nov 12, 2025',
    readTime: '7 min read',
  },
  {
    id: 3,
    title: 'Experiencing Local Culture: A Guide',
    excerpt:
      'Learn how to immerse yourself in authentic local experiences and connect with communities worldwide.',
    image:
      'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1600&q=80',
    category: 'Culture',
    author: 'Emma Rodriguez',
    date: 'Nov 8, 2025',
    readTime: '6 min read',
  },
];

const BlogSection = ({ blogPosts = blogPost }) => {
  const router = useRouter();

  return (
    <section className='py-24 bg-muted/30'>
      <div className='container mx-auto px-4'>
        {/* Header */}
        <Reveal className='text-center mb-16'>
          <p className='text-primary font-semibold mb-2 uppercase tracking-wider'>
            Travel Insights
          </p>
          <h2 className='font-heading text-3xl md:text-5xl font-bold mb-4 italic tracking-wide'>
            Latest from Our Blog
          </h2>
          <p className='text-muted-foreground text-lg max-w-2xl mx-auto'>
            Discover travel tips, destination guides, and inspiring stories from
            around the world
          </p>
        </Reveal>

        {/* Blog Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {blogPosts.slice(0, 6).map((post, index) => {
            const { day, month, year } = formatDate(post?.createdAt);
            return (
              <Reveal
                key={index}
                className='h-full'
                delay={(index % 3) * 0.08}>
                <a href={`/blog/${post.slug}`} className='block h-full'>
                  <Card className='group p-0 overflow-hidden border-0 card-shadow hover:hover-shadow transition-all duration-300 cursor-pointer relative h-full flex flex-col'>
                    <CardContent className='p-0 h-full flex flex-col'>
                      {/* Image */}
                      <div className='relative overflow-hidden aspect-[16/10]'>
                        <Image
                          src={sanitizeGCSUrl(
                            post.displayImg || post.image,
                            post.slug || post.title,
                          )}
                          alt={post.title}
                          fill
                          className='object-cover group-hover:scale-105 transition-transform duration-500'
                          sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                        />
                        {/* {post.categories?.length > 0 && (
                          <Badge className='absolute top-4 left-4 bg-primary text-primary-foreground'>
                            {post.categories[0].tag}
                          </Badge>
                        )} */}
                      </div>

                      {/* Content */}
                      <div className='p-6 flex flex-col flex-1'>
                        {/* Meta */}
                        <div className='flex items-center gap-4 text-sm text-muted-foreground mb-3'>
                          <div className='flex items-center gap-1'>
                            <Calendar className='w-4 h-4' />
                            <span>
                              {post.date || `${day} ${month}, ${year}`}
                            </span>
                          </div>
                          {post.readTime && (
                            <div className='flex items-center gap-1'>
                              <Clock className='w-4 h-4' />
                              <span>{post.readTime}</span>
                            </div>
                          )}
                        </div>

                        {/* Title */}
                        <h3 className='font-heading text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2 tracking-tight'>
                          {post.title}
                        </h3>

                        {/* Excerpt */}
                        <p className='text-muted-foreground mb-4 line-clamp-3'>
                          {post.excerpt || post.bodyAlt}
                        </p>

                        {/* Footer */}
                        <div className='flex items-center justify-between gap-3 pt-4 border-t border-border mt-auto'>
                          <div className='flex min-w-0 items-center gap-2'>
                            <User className='w-4 h-4 shrink-0 text-primary' />
                            <span className='truncate text-sm font-medium text-muted-foreground'>
                              {post.author}
                            </span>
                          </div>

                          <button
                            onClick={() => {
                              router.push(`/blog/${post.slug}`);
                            }}
                            className='flex shrink-0 items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all'>
                            Read More
                            <ArrowRight className='w-4 h-4' />
                          </button>
                        </div>
                      </div>
                    </CardContent>
                    <button
                      aria-label={`Open blog ${post.title}`}
                      onClick={() => router.push(`/blog/${post.slug}`)}
                      className='absolute inset-0'
                    />
                  </Card>
                </a>
              </Reveal>
            );
          })}
        </div>

        {/* View All */}
        <Reveal className='text-center mt-12'>
          <Button
            onClick={() => {
              router.push('/blogs');
            }}
            variant='outline'
            size='lg'
            className='px-8 border-primary text-primary hover:text-white hover:bg-primary transition-colors duration-200'>
            View All Articles
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default BlogSection;
