import { usePage } from "@inertiajs/react";

export default function BooksIndex() {
    const { books } = usePage().props as any;

    return (
        <div className="max-w-7xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-8">
                Books Library
            </h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {books.data.map((book: any) => (
                    <div key={book.id} className="border p-5 rounded-xl">
                        <h2 className="text-xl font-bold">
                            {book.attributes.title}
                        </h2>

                        <p>{book.attributes.author}</p>
                        <p>${book.attributes.price}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}