import { headers } from 'next/headers';
import { getTheme } from '../../../../lib/getTheme';
import { blogApi } from '../../../../lib/api/blog';
import SingleBlogHeader from '../../../../components/blog/SingleBlogHeader';
import SingleBlogContent from '../../../../components/blog/SingleBlogContent';
import RelatedBlogs from '../../../../components/blog/RelatedBlogs';
import { notFound } from 'next/navigation';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const headerList = await headers();
  const brand = headerList.get('x-brand') || 'magikpro';
  const theme = getTheme(brand);

  const { slug } = await params;

  try {
    const response = await blogApi.getBlogBySlug(slug, brand);
    
    if (!response.data) {
      notFound();
    }

    const { blog, relatedBlogs } = response.data;

    return (
      <div className="min-h-screen bg-white">
        <SingleBlogHeader blog={blog} theme={theme} />
        <SingleBlogContent blog={blog} />
        <RelatedBlogs blogs={relatedBlogs} theme={theme} />
      </div>
    );
  } catch (error) {
    console.log(error);
    notFound();
  }
}