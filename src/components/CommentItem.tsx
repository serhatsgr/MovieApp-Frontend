import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CommentResponse } from '../models/comment'; 
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';

interface Props {
  comment: CommentResponse;
  currentUsername: string | null;
  isAdmin: boolean;
  onReply: (commentId: number, username: string) => void;
  onDelete: (commentId: number) => void;
  onEdit: (comment: CommentResponse) => void;
  depth?: number;
}

const CommentItem: React.FC<Props> = ({ comment, currentUsername, isAdmin, onReply, onDelete, onEdit, depth = 0 }) => {
  const isOwner = currentUsername === comment.userName;
  const canDelete = isOwner || isAdmin;
  
  let formattedDate = '';
  try {
    formattedDate = formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true, locale: tr });
  } catch (e) {
    formattedDate = 'Az önce';
  }

  const containerStyle = {
    marginLeft: depth > 0 ? 16 : 0,
    borderLeftWidth: depth > 0 ? 2 : 0,
    borderLeftColor: depth > 0 ? '#333' : 'transparent',
    paddingLeft: depth > 0 ? 10 : 0
  };

  return (
    <View>
      <View style={[styles.container, containerStyle]}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
              {comment.userName.charAt(0).toUpperCase()}
          </Text>
        </View>

        <View style={styles.contentContainer}>
          <View style={styles.header}>
              <Text style={styles.username}>{comment.userName}</Text>
              <Text style={styles.date}>{formattedDate}</Text>
          </View>

          {comment.parentCommentId && (
             <View style={styles.replyBadge}>
               <Ionicons name="return-down-forward" size={12} color="#999" />
               <Text style={styles.replyingTo}>bir yoruma yanıt verdi</Text>
             </View>
          )}

          <Text style={styles.content}>{comment.content}</Text>

          <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.actionBtn} onPress={() => onReply(comment.id, comment.userName)}>
                  <Ionicons name="chatbubble-outline" size={14} color="#B3B3B3" />
                  <Text style={styles.actionText}>Yanıtla</Text>
              </TouchableOpacity>

              {isOwner && (
                  <TouchableOpacity style={styles.actionBtn} onPress={() => onEdit(comment)}>
                      <Ionicons name="pencil-outline" size={14} color="#B3B3B3" />
                      <Text style={styles.actionText}>Düzenle</Text>
                  </TouchableOpacity>
              )}

              {canDelete && (
                  <TouchableOpacity style={[styles.actionBtn, styles.deleteBtn]} onPress={() => onDelete(comment.id)}>
                      <Ionicons name="trash-outline" size={14} color="#E50914" />
                      <Text style={styles.deleteText}>Sil</Text>
                  </TouchableOpacity>
              )}
          </View>
        </View>
      </View>

      {comment.replies && comment.replies.map((reply) => (
        <CommentItem 
          key={reply.id} 
          comment={reply} 
          currentUsername={currentUsername}
          isAdmin={isAdmin}
          onReply={onReply}
          onDelete={onDelete}
          onEdit={onEdit}
          depth={depth + 1}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 12,
    marginBottom: 8,
  },
  avatar: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#1E1E1E',
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
    borderWidth: 1, borderColor: '#333'
  },
  avatarText: { color: '#E50914', fontWeight: 'bold', fontSize: 16 },
  contentContainer: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  username: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  date: { color: '#666', fontSize: 11 },
  replyBadge: { flexDirection: 'row', alignItems: 'center', marginBottom: 4, gap: 4 },
  replyingTo: { color: '#888', fontSize: 11, fontStyle: 'italic' },
  content: { color: '#E0E0E0', fontSize: 14, lineHeight: 20, marginBottom: 8 },
  actionsRow: { flexDirection: 'row', gap: 16, marginTop: 2 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  actionText: { color: '#B3B3B3', fontSize: 12, fontWeight: '500' },
  deleteBtn: { marginLeft: 'auto' }, 
  deleteText: { color: '#E50914', fontSize: 12, fontWeight: '600' }
});

export default CommentItem;