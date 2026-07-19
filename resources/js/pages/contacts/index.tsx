import { Head } from '@inertiajs/react';

interface Contact {
    id: number;
    name: string;
    email: string;
    message: string;
    created_at: string;
}

interface Props {
    contacts: {
        data: Contact[];
    };
}

export default function Index({ contacts }: Props) {
    return (
        <>
            <Head title="Contact Messages" />

            <div className="min-h-screen bg-slate-50 p-6">
                <div className="mx-auto max-w-7xl">
                    <h1 className="mb-6 text-3xl font-bold text-slate-800">
                        Contact Messages
                    </h1>

                    <div className="overflow-hidden rounded-xl bg-white shadow">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-emerald-600 text-white">
                                <tr>
                                    <th className="px-6 py-3 text-left">
                                        Name
                                    </th>
                                    <th className="px-6 py-3 text-left">
                                        Email
                                    </th>
                                    <th className="px-6 py-3 text-left">
                                        Message
                                    </th>
                                    <th className="px-6 py-3 text-left">
                                        Date
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200">
                                {contacts.data.length > 0 ? (
                                    contacts.data.map((contact) => (
                                        <tr
                                            key={contact.id}
                                            className="hover:bg-gray-50"
                                        >
                                            <td className="px-6 py-4">
                                                {contact.name}
                                            </td>

                                            <td className="px-6 py-4">
                                                {contact.email}
                                            </td>

                                            <td className="max-w-md px-6 py-4">
                                                {contact.message}
                                            </td>

                                            <td className="px-6 py-4">
                                                {new Date(
                                                    contact.created_at,
                                                ).toLocaleDateString('en-GB', {
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric',
                                                })}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="py-8 text-center text-gray-500"
                                        >
                                            No contact messages found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}
