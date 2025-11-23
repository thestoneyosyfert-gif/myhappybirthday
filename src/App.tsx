
import { useState, useEffect } from 'react';
import { Profile } from './types/profile';
import { ProfileForm } from './components/ProfileForm';
import { ProfileList } from './components/ProfileList';

function App() {
  const [profiles, setProfiles] = useState<Profile[]>(() => {
    const saved = localStorage.getItem('profiles');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('profiles', JSON.stringify(profiles));
  }, [profiles]);

  const handleAddProfile = (profile: Profile) => {
    setProfiles(prev => [profile, ...prev]);
  };

  return (
    <div className="min-h-screen bg-background">
      <div 
        className="w-full bg-gradient-to-r from-primary/10 via-accent/20 to-primary/10 py-16 mb-8"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&h=400&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay',
        }}
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-4">
            شارك معلوماتك الشخصية
          </h1>
          <p className="text-center text-lg text-muted-foreground max-w-2xl mx-auto">
            منصة لمشاركة المعلومات الشخصية وحسابات التواصل الاجتماعي مع الآخرين
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-12">
        <div className="mb-12">
          <ProfileForm onSubmit={handleAddProfile} />
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-6 text-foreground">الملفات الشخصية المنشورة</h2>
          <ProfileList profiles={profiles} />
        </div>
      </div>
    </div>
  );
}

export default App;