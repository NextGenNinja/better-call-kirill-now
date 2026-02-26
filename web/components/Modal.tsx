'use client';

import { Portal } from './Portal';
import {useEffect} from "react";

export function Modal({
                          open,
                          onClose,
                          title,
                          children,
                      }: {
    open: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
}) {
    if (!open) return null;


    return (
        <Portal>
            <div className="fixed inset-0 z-[9999] overflow-y-auto">
                {/* overlay */}
                <button
                    className="absolute inset-0 bg-black/60"
                    onClick={onClose}
                    aria-label="Закрыть"
                />

                {/* layout */}
                <div className="relative min-h-full flex items-start justify-center px-4 py-10">
                    <div
                        className="w-full max-w-xl rounded-2xl glass p-6
                       max-h-[calc(100vh-5rem)] overflow-y-auto"
                        role="dialog"
                        aria-modal="true"
                    >
                        <div className="flex items-center justify-between gap-4">
                            <h3 className="text-xl font-bold">{title ?? 'Заказать звонок'}</h3>
                            <button className="btn btn-outline px-3 py-2" onClick={onClose}>
                                ✕
                            </button>
                        </div>

                        <div className="mt-4">{children}</div>
                    </div>
                </div>
            </div>
        </Portal>
    );
}