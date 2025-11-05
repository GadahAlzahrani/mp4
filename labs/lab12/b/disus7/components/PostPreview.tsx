import {PostProps} from "@/types/PostProps";

export default function PostPreview({post}:{}) {
    return (
        <div>
            <h4>
                {post.title}
            </h4>
            <p>
                {post.upvotes-post.downvotes}
            </p>
        </div>

    )
}