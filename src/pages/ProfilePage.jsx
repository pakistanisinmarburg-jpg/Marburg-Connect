import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { User, Mail, Users, LogOut, Shield, Settings, ChevronRight, Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

const menuItems = [
  { icon: Languages, label: 'Sprach Café', path: '/sprach-cafe' },
  { icon: Shield, label: 'Report an Issue', path: '/report' },
  { icon: Settings, label: 'Settings', path: '/profile' },
];

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEdit, setShowEdit] = useState(false);

  useEffect(() => {
    base44.auth.me().then((u) => {
      setUser(u);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="sticky top-0 z-40 bg-card/90 backdrop-blur-xl border-b border-border px-4 py-3">
        <h1 className="text-lg font-bold">Profile</h1>
      </div>

      <div className="p-4">
        {/* Profile Card */}
        <div className="bg-card rounded-2xl border border-border p-5 text-center mb-4">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
            <span className="text-2xl font-bold text-primary">
              {user?.full_name?.[0]?.toUpperCase() || '?'}
            </span>
          </div>
          <h2 className="text-lg font-bold">{user?.full_name || 'User'}</h2>
          <p className="text-sm text-muted-foreground mt-0.5">{user?.email || ''}</p>
          {user?.role === 'admin' && (
            <Badge className="mt-2 bg-amber-100 text-amber-700 border-amber-200">Admin</Badge>
          )}
          <Button variant="outline" size="sm" className="mt-3" onClick={() => setShowEdit(true)}>
            Edit Profile
          </Button>
        </div>

        {/* Communities Joined */}
        <div className="bg-card rounded-2xl border border-border p-4 mb-4">
          <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            Communities Joined
          </h3>
          <div className="space-y-2">
            {['International Marburg', 'Students', 'Language Exchange'].map((name) => (
              <div key={name} className="flex items-center gap-2 p-2 bg-muted rounded-xl">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                  {name[0]}
                </div>
                <span className="text-sm font-medium">{name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden mb-4">
          {menuItems.map(({ icon: Icon, label, path }, i) => (
            <Link
              key={label}
              to={path}
              className={`flex items-center gap-3 p-4 hover:bg-muted/50 transition-colors ${i < menuItems.length - 1 ? 'border-b border-border' : ''}`}
            >
              <Icon className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium flex-1">{label}</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </Link>
          ))}
        </div>

        <Button
          variant="outline"
          className="w-full border-red-200 text-red-600 hover:bg-red-50"
          onClick={() => base44.auth.logout()}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>

      <Dialog open={showEdit} onOpenChange={setShowEdit}>
        <DialogContent className="max-w-[90vw] rounded-2xl">
          <DialogHeader><DialogTitle>Edit Profile</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium mb-1 block">Name</label>
              <Input value={user?.full_name || ''} disabled className="bg-muted" />
              <p className="text-[10px] text-muted-foreground mt-1">Name cannot be changed here</p>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Email</label>
              <Input value={user?.email || ''} disabled className="bg-muted" />
            </div>
            <Button onClick={() => setShowEdit(false)} className="w-full">Done</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}