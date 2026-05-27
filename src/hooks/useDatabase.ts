import { useEffect, useState } from 'react';
import { initDatabase } from '@/db/database';

// 数据库初始化状态
interface DbState {
  isReady: boolean;
  error: Error | null;
}

// 在根布局中调用，确保数据库就绪后再渲染子组件
export function useDatabase(): DbState {
  const [state, setState] = useState<DbState>({
    isReady: false,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    async function setup() {
      try {
        await initDatabase();
        if (!cancelled) {
          setState({ isReady: true, error: null });
        }
      } catch (err) {
        if (!cancelled) {
          setState({
            isReady: false,
            error: err instanceof Error ? err : new Error('数据库初始化失败'),
          });
        }
      }
    }

    setup();

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
