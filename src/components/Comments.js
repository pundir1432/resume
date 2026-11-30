'use client';

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Plus, Pencil, Trash2, Check, MessageSquare } from 'lucide-react';
import {
  addComment,
  deleteComment,
  editComment,
  hydrateComments,
  toggleComment,
} from '@/redux/reducer';

const Comments = () => {
  const [newComment, setNewComment] = useState('');
  const [editingComment, setEditingComment] = useState(null);
  const [newText, setNewText] = useState('');
  const comments = useSelector((state) => state.comments.comments);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(hydrateComments());
  }, [dispatch]);

  const handleAddComment = () => {
    if (newComment.trim()) {
      dispatch(addComment(newComment.trim()));
      setNewComment('');
    }
  };

  const handleEditComment = (comment) => {
    setEditingComment(comment);
    setNewText(comment.text);
  };

  const handleSaveEdit = () => {
    if (editingComment && newText.trim()) {
      dispatch(editComment(editingComment.id, newText.trim()));
      setEditingComment(null);
      setNewText('');
    }
  };

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-zinc-950/70 p-5 backdrop-blur-md">
      <div className="mb-3 flex items-center gap-2">
        <MessageSquare className="h-4 w-4 text-lime-400" />
        <h4 className="m-0 font-display text-sm font-semibold text-white">
          Visitor Notes
        </h4>
        <span className="ml-auto font-mono text-[11px] text-zinc-500">
          {comments.length} {comments.length === 1 ? 'note' : 'notes'}
        </span>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAddComment();
            }
          }}
          placeholder="Leave a quick note or feedback..."
          className="h-10 flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-lime-400/50"
        />
        <button
          type="button"
          onClick={handleAddComment}
          aria-label="Add note"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime-400 text-zinc-950 transition-colors hover:bg-lime-300 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <ul className="m-0 mt-4 max-h-44 list-none space-y-2 overflow-y-auto p-0 pr-1">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <li
              key={comment.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-sm"
            >
              {editingComment?.id === comment.id ? (
                <div className="flex flex-1 items-center gap-2">
                  <input
                    type="text"
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleSaveEdit();
                      }
                    }}
                    placeholder="Edit note"
                    className="h-8 flex-1 rounded-lg border border-white/15 bg-zinc-900 px-2.5 text-xs text-white outline-none focus:border-sky-400/50"
                  />
                  <button
                    type="button"
                    onClick={handleSaveEdit}
                    aria-label="Save edited note"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 cursor-pointer"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <span
                  onClick={() => dispatch(toggleComment(comment.id))}
                  className={`flex-1 cursor-pointer break-words text-xs sm:text-sm ${
                    comment.completed
                      ? 'text-zinc-500 line-through'
                      : 'text-zinc-200'
                  }`}
                >
                  {comment.text}
                </span>
              )}

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleEditComment(comment)}
                  aria-label="Edit note"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-sky-300 cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => dispatch(deleteComment(comment.id))}
                  aria-label="Delete note"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-rose-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))
        ) : (
          <li className="py-2 text-xs text-zinc-500">
            No visitor notes yet — be the first to leave one.
          </li>
        )}
      </ul>
    </div>
  );
};

export default Comments;
