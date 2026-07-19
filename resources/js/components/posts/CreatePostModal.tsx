import { X } from 'lucide-react';

//import type { User } from '@/types/index';
import Create from '../../pages/posts/create'; // adjust the path if needed

interface Props {
    open: boolean;
    onClose: () => void;
    auth: any;
    onCreated: (post: any) => void;
}

export default function CreatePostModal({
    open,
    onClose,
    auth,
    onCreated,
}: Props) {
    if (!open) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={onClose}
        >
            <div
                className="relative flex max-h-[90vh] w-full max-w-3xl flex-col rounded-3xl bg-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex-shrink-0 border-b px-6 py-5">
                    <h2 className="text-2xl font-bold text-slate-800">
                        Create Post
                    </h2>

                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 rounded-full bg-slate-100 p-2 hover:bg-slate-200"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <Create
                        auth={auth}

                         onCreated={onCreated}
                        onClose={onClose}
                       
                    />
                </div>
            </div>
        </div>
    );
}
