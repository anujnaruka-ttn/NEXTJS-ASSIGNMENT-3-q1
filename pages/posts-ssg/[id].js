import Link from "next/link";

export default function SinglePostSSG({ post: singlePostData }) {
  return (
        <div className="min-h-screen bg-gray-100 flex flex-col gap-4 justify-center items-center py-10">
            <div className="w-full max-w-3xl bg-white shadow-lg rounded-xl p-8">

                <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
                    SSG + ISR Dynamic Route
                </h1>

                <div className="space-y-4 border p-6 rounded-lg bg-gray-50">
                    <p className="text-sm text-gray-500">
                        Post ID: {singlePostData.id}
                    </p>

                    <h2 className="text-2xl font-semibold text-gray-700">
                        {singlePostData.title}
                    </h2>

                    <p className="text-gray-600 leading-relaxed">
                        {singlePostData.body}
                    </p>
                </div>

            </div>

            <Link
                href={'/static-fetch'}
                className="px-4 py-3 bg-gray-400 rounded-md"
            >
                GO BACK
            </Link>
        </div>
  );
}

export async function getStaticPaths() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5"
  );

  const posts = await res.json();

  const paths = posts.map(post => ({
    params: { id: post.id.toString() },
  }));

  return {
    paths,
    fallback: "blocking"
  };
}

export async function getStaticProps({ params }) {
  const { id } = params;

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );

  if (!res.ok) {
    return {
      notFound: true,
    };
  }

  const post = await res.json();

  return {
    props: {
      post,
    },
    revalidate: 60,
  };
}
