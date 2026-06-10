interface NewsItem {
    id: number;
    title: string;
    content: string;
    status: string;
}

interface Meta {
    current_page: number;
    last_page: number;
    total: number;
}

interface Props {
    // পরিবর্তন ১: news নিজেই এখন সরাসরি অ্যারে (Array), কোনো '.data' র্যাপার নেই
    news: NewsItem[]; 
    meta: Meta;
}

export default function NewsList({ news, meta }: Props) {
    // পরিবর্তন ২: সরাসরি 'news' ভ্যারিয়েবলটি ব্যবহার করুন, 'news.data' নয়
    const newsList = news || [];

    return (
        <div className="p-6 bg-white rounded-lg shadow-sm">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">
                My News List ({meta.total})
            </h1>
            
            <div className="space-y-4">
                {newsList.map((item) => (
                    <div key={item.id} className="border border-gray-200 p-5 rounded-xl shadow-sm bg-gray-50">
                        <div className="flex justify-between items-start mb-2">
                            <h2 className="text-xl font-semibold text-gray-900">{item.title}</h2>
                            <span className={`px-2 py-1 rounded-md text-xs font-medium uppercase ${
                                item.status === 'published' 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-yellow-100 text-yellow-800'
                            }`}>
                                {item.status}
                            </span>
                        </div>
                        <p className="text-gray-600 leading-relaxed mt-2 line-clamp-3">
                            {item.content}
                        </p>
                    </div>
                ))}

                {/* সেফটি চেক */}
                {newsList.length === 0 && (
                    <p className="text-gray-500 text-center py-8">No news found.</p>
                )}
            </div>
        </div>
    );
}