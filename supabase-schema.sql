-- Supabase SQL Editor에서 실행하세요

CREATE TABLE todos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  done BOOLEAN DEFAULT false NOT NULL,
  tag TEXT,
  due_date DATE,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- RLS 활성화 (본인 데이터만 접근 가능)
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "user_own_todos" ON todos
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
