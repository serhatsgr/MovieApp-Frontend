import React, { useEffect, useState, useRef } from 'react';
import { 
  View, StyleSheet, KeyboardAvoidingView, Platform, 
  TextInput, TouchableOpacity, ActivityIndicator, Text, Keyboard,
  SafeAreaView 
} from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useHeaderHeight } from '@react-navigation/elements';
import { KeyboardAwareFlatList } from 'react-native-keyboard-aware-scroll-view';

import { CommonStackParamList } from '../../navigation/types';
import commentService from '../../services/commentService';
import { CommentResponse } from '../../models/comment';
import { useAuth } from '../../hooks/useAuth';
import CommentItem from '../../components/CommentItem';
import CustomAlert from '../../components/CustomAlert'; // YENİ BİLEŞEN

const CommentsScreen = () => {
  const route = useRoute<RouteProp<CommonStackParamList, 'Comments'>>();
  const { filmId } = route.params;
  const { username, isAdmin } = useAuth();
  const headerHeight = useHeaderHeight();

  const [comments, setComments] = useState<CommentResponse[]>([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [replyTo, setReplyTo] = useState<{ id: number; username: string } | null>(null);
  const [editingComment, setEditingComment] = useState<{ id: number; content: string } | null>(null);

  const [alertVisible, setAlertVisible] = useState(false);
  const [commentToDelete, setCommentToDelete] = useState<number | null>(null);

  const inputRef = useRef<TextInput>(null);

  useEffect(() => { fetchComments(); }, [filmId]);

  const fetchComments = async () => {
    setLoading(true);
    try {
      const res = await commentService.getCommentsByFilm(filmId);
      setComments(res.data);
    } catch (error) { console.log(error); } 
    finally { setLoading(false); }
  };

  const handleSend = async () => {
    if (!text.trim()) return;
    setSending(true);
    try {
      if (editingComment) {
        await commentService.updateComment(editingComment.id, text);
        setEditingComment(null);
      } else {
        await commentService.addComment({ content: text, filmId, parentCommentId: replyTo?.id });
        setReplyTo(null);
      }
      setText('');
      Keyboard.dismiss();
      fetchComments();
    } catch (error: any) {
      console.log("Yorum gönderme hatası:", error.message);
    } finally { setSending(false);     }
  };

  const handleDeletePress = (commentId: number) => {
    setCommentToDelete(commentId);
    setAlertVisible(true);
  };

  const confirmDelete = async () => {
    if (commentToDelete === null) return;
    setAlertVisible(false);
    try {
        await commentService.deleteComment(commentToDelete);
        fetchComments();
    } catch (e) { 
    }
    setCommentToDelete(null);
  };

  const handleReply = (commentId: number, userToReply: string) => {
    setEditingComment(null);
    setReplyTo({ id: commentId, username: userToReply });
    setText(`@${userToReply} `);
    inputRef.current?.focus();
  };

  const handleEdit = (comment: CommentResponse) => {
    setReplyTo(null);
    setEditingComment({ id: comment.id, content: comment.content });
    setText(comment.content);
    inputRef.current?.focus();
  };

  const cancelAction = () => {
    setReplyTo(null);
    setEditingComment(null);
    setText('');
    Keyboard.dismiss();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? headerHeight + 20 : 0}
      >
        {loading ? (
          <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#E50914" />
        ) : (
          <KeyboardAwareFlatList
            data={comments}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <CommentItem
                comment={item}
                currentUsername={username}
                isAdmin={isAdmin}
                onReply={handleReply}
                onDelete={handleDeletePress} // Alert yerine bu fonksiyonu çağır
                onEdit={handleEdit}
              />
            )}
            contentContainerStyle={styles.listContent}
            style={{ backgroundColor: '#000' }}
            ListEmptyComponent={<Text style={styles.empty}>Henüz yorum yok. İlk yorumu sen yap!</Text>}
            refreshing={loading}
            onRefresh={fetchComments}
          />
        )}

        <View style={styles.inputContainer}>
          {(replyTo || editingComment) && (
            <View style={styles.infoBar}>
              <Text style={styles.infoText}>
                {editingComment 
                  ? "Yorumu Düzenliyorsun" 
                  : <Text>Yanıt: <Text style={{fontWeight:'bold', color:'#FFF'}}>{replyTo?.username}</Text></Text>
                }
              </Text>
              <TouchableOpacity onPress={cancelAction}>
                <Ionicons name="close" size={20} color="#B3B3B3" />
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.inputRow}>
            <TextInput
              ref={inputRef}
              style={styles.input}
              placeholder="Yorumunuzu yazın..."
              placeholderTextColor="#666"
              value={text}
              onChangeText={setText}
              multiline
            />
            <TouchableOpacity
              style={[styles.sendBtn, !text.trim() && styles.disabledBtn]}
              onPress={handleSend}
              disabled={sending || !text.trim()}
            >
              {sending ? <ActivityIndicator color="#FFF" size="small" /> : <Ionicons name="arrow-up" size={20} color="#FFF" />}
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>

      <CustomAlert 
         visible={alertVisible}
         title="Yorumu Sil"
         message="Bu yorumu silmek istediğinize emin misiniz?"
         onCancel={() => setAlertVisible(false)}
         onConfirm={confirmDelete}
         type="danger"
         confirmText="Sil"
       />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#000' },
  container: { flex: 1 },
  listContent: { padding: 16, paddingBottom: 100 },
  empty: { textAlign: 'center', marginTop: 100, color: '#666', fontSize: 16 },

  inputContainer: {
    backgroundColor: '#121212',
    borderTopWidth: 1,
    borderTopColor: '#333',
    paddingBottom: Platform.OS === 'ios' ? 20 : 10,
  },
  infoBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 10, backgroundColor: '#1E1E1E', borderBottomWidth: 1, borderBottomColor: '#333'
  },
  infoText: { color: '#E50914', fontSize: 12 },
  
  inputRow: { flexDirection: 'row', alignItems: 'flex-end', padding: 12, gap: 10 },
  input: {
    flex: 1,
    backgroundColor: '#333',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 100,
    color: '#FFF',
    fontSize: 15
  },
  sendBtn: {
    width: 40, height: 40,
    borderRadius: 20,
    backgroundColor: '#E50914',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 2
  },
  disabledBtn: { backgroundColor: '#444' }
});

export default CommentsScreen;