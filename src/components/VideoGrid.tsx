import { VideoCard } from "./VideoCard"

const VIDEOS = [{
    title : "How to learn coding in 30 Days | 30 Day Plan | Lets learn",
    thumb : "/pic.avif",
    channel : "/channel.jpg",
    author : "Lets Learn",
    views : "1.2M views",
    timestamp : "2 days ago"
},
{
    title : "How to learn coding in 30 Days | 30 Day Plan | Lets learn",
    thumb : "/pic.avif",
    channel : "/channel.jpg",
    author : "Lets Learn",
    views : "1.2M views",
    timestamp : "2 days ago"
},
{
    title : "How to learn coding in 30 Days | 30 Day Plan | Lets learn",
    thumb : "/pic.avif",
    channel : "/channel.jpg",
    author : "Lets Learn",
    views : "1.2M views",
    timestamp : "2 days ago"
},
{
    title : "How to learn coding in 30 Days | 30 Day Plan | Lets learn",
    thumb : "/pic.avif",
    channel : "/channel.jpg",
    author : "Lets Learn",
    views : "1.2M views",
    timestamp : "2 days ago"
},
{
    title : "How to learn coding in 30 Days | 30 Day Plan | Lets learn",
    thumb : "/pic.avif",
    channel : "/channel.jpg",
    author : "Lets Learn",
    views : "1.2M views",
    timestamp : "2 days ago"
}
]


export const VideoGrid = () => {
    return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {VIDEOS.map(video => <div>
            <VideoCard 
                title={video.title}
                thumb={video.thumb}
                channel={video.channel}
                author={video.author}
                views={video.views}
                timestamp={video.timestamp}
            ></VideoCard>
        </div>)}
    </div>
}