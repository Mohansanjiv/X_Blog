
// import { useEffect, useState } from "react";
// import { fetchPosts } from "../services/postService";
// import PostCard from "../components/PostCard";

// function Home() {
//     const [posts, setPosts] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     useEffect(() => {
//         const loadPosts = async () => {
//             try {
//                 setLoading(true);
//                 const data = await fetchPosts();
//                 setPosts(data);
//             } catch (error) {
//                 setError(error.message);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         loadPosts();
//     }, []);

//     if (loading) return <p>Loading posts...</p>;

//     if (error) return <p>{error}</p>;

//     return (
//         <div className="home-container">

//             <h1>Explore Posts</h1>

//             {posts.length === 0 ? (
//                 <p>No posts available.</p>
//             ) : (
//                 posts.map((post) => (
//                     <PostCard key={post._id} post={post} />
//                 ))
//             )}

//         </div>
//     );
// }

// export default Home;
import { useEffect, useMemo, useState } from "react";
import PostCard from "../components/PostCard";
import { getAllPosts } from "../services/postService";

function Home() {
    const [posts, setPosts] = useState([]);
    const [search, setSearch] = useState("");
    const [tagFilter, setTagFilter] = useState("");
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const limit = 5;

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true);
                const data = await getAllPosts();
                setPosts(data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load posts."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    const filteredPosts = useMemo(() => {
        const searchText = search.toLowerCase().trim();

        const selectedTags = tagFilter
            .toLowerCase()
            .split(",")
            .map(tag => tag.trim())
            .filter(Boolean);

        return posts.filter(post => {
            const matchesSearch =
                post.title?.toLowerCase().includes(searchText) ||
                post.content?.toLowerCase().includes(searchText);

            const postTags = (post.tags || []).map(tag =>
                String(tag).toLowerCase()
            );

            const matchesTags =
                selectedTags.length === 0 ||
                selectedTags.every(tag => postTags.includes(tag));

            return matchesSearch && matchesTags;
        });
    }, [posts, search, tagFilter]);

    const totalPages = Math.ceil(filteredPosts.length / limit);

    const currentPosts = filteredPosts.slice(
        (page - 1) * limit,
        page * limit
    );

    const handleSearchChange = (e) => {
        setSearch(e.target.value);
        setPage(1);
    };

    const handleTagChange = (e) => {
        setTagFilter(e.target.value);
        setPage(1);
    };

    if (loading) {
        return <p className="status-message">Loading posts...</p>;
    }

    return (
        <div className="home-container">
            <h1>Explore Posts</h1>

            {error && (
                <p className="error-message">{error}</p>
            )}

            <div className="filter-container">
                <input
                    type="text"
                    placeholder="Search by keyword..."
                    value={search}
                    onChange={handleSearchChange}
                />

                <input
                    type="text"
                    placeholder="Filter by tags (comma-separated)"
                    value={tagFilter}
                    onChange={handleTagChange}
                />
            </div>

            <div className="posts-container">
                {currentPosts.length > 0 ? (
                    currentPosts.map(post => (
                        <PostCard
                            key={post._id}
                            post={post}
                        />
                    ))
                ) : (
                    <p>No posts found.</p>
                )}
            </div>

            {totalPages > 1 && (
                <div className="pagination">
                    <button
                        type="button"
                        disabled={page === 1}
                        onClick={() => setPage(prev => prev - 1)}
                    >
                        Previous
                    </button>

                    <span>
                        Page {page} of {totalPages}
                    </span>

                    <button
                        type="button"
                        disabled={page === totalPages}
                        onClick={() => setPage(prev => prev + 1)}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}

export default Home;