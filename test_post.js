import "dotenv/config";
import fetch from "node-fetch";

// POST: 新規ユーザー追加
const addUser = async (username) => {
  const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/userTable`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "apikey": process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username })
  });

  if (response.ok) {
    console.log(`[POST] 成功 (ステータス: ${response.status}) - ユーザー「${username}」を追加しました`);
  } else {
    console.log(`[POST] エラー発生 (ステータス: ${response.status})`);
  }
};

// UPDATE: ユーザー情報の更新
const updateUser = async (id, newUsername) => {
  const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/userTable?id=eq.${id}`;
  const response = await fetch(url, {
    method: "PATCH",
    headers: {
      "apikey": process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username: newUsername })
  });

  if (response.ok) {
    console.log(`[UPDATE] 成功 (ステータス: ${response.status}) - ID ${id} の名前を「${newUsername}」に更新しました`);
  } else {
    console.log(`[UPDATE] エラー発生 (ステータス: ${response.status})`);
  }
};

// DELETE: ユーザー削除
const deleteUser = async (id) => {
  const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/userTable?id=eq.${id}`;
  const response = await fetch(url, {
    method: "DELETE",
    headers: {
      "apikey": process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`
    }
  });

  if (response.ok) {
    console.log(`[DELETE] 成功 (ステータス: ${response.status}) - ユーザーID ${id} を削除しました`);
  } else {
    console.log(`[DELETE] エラー発生 (ステータス: ${response.status})`);
  }
};

// ==========================================
// 1つずつコメント（//）を外して実行
// ==========================================

// // addUser("高橋風香");
// updateUser(2, "田中花子");
deleteUser(3);