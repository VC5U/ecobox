import { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { Toaster } from "./components/ui/sonner";
import { LoginForm } from "./components/auth/LoginForm";
import { RegisterForm } from "./components/auth/RegisterForm";
import { RecoverPassword } from "./components/auth/RecoverPassword";
import { Sidebar } from "./components/layout/Sidebar";
import { FamilySelector } from "./components/families/FamilySelector";
import { CreateFamily } from "./components/families/CreateFamily";
import { JoinFamily } from "./components/families/JoinFamily";
import { PlantList } from "./components/plants/PlantList";
import { PlantDashboard } from "./components/plants/PlantDashboard";
import { CreatePlant } from "./components/plants/CreatePlant";
import { PlantHistory } from "./components/plants/PlantHistory";
import { PlantTracking } from "./components/plants/PlantTracking";
import { NotificationList } from "./components/notifications/NotificationList";
import { getFamiliesForUser, getPlantsForFamily } from "./lib/storage";
import type { Familia, Planta } from "./types";

type AuthView = "login" | "register" | "recover";
type AppView = "plants" | "family" | "notifications";
type PlantView = "list" | "dashboard" | "create" | "history" | "tracking";
type FamilyView = "list" | "create" | "join";

function AppContent() {
  const { user, currentFamily, setCurrentFamily } = useAuth();
  const [authView, setAuthView] = useState<AuthView>("login");
  const [appView, setAppView] = useState<AppView>("plants");
  const [plantView, setPlantView] = useState<PlantView>("list");
  const [familyView, setFamilyView] = useState<FamilyView>("list");
  const [selectedPlant, setSelectedPlant] = useState<Planta | null>(null);
  const [families, setFamilies] = useState<Familia[]>([]);
  const [plants, setPlants] = useState<Planta[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Load families when user changes
  useEffect(() => {
    if (user) {
      const userFamilies = getFamiliesForUser(user.idUsuario);
      setFamilies(userFamilies);
      
      if (userFamilies.length > 0 && !currentFamily) {
        setCurrentFamily(userFamilies[0]);
      }
    }
  }, [user, currentFamily, setCurrentFamily]);

  // Load plants when family changes
  useEffect(() => {
    if (currentFamily) {
      const familyPlants = getPlantsForFamily(currentFamily.idFamilia);
      setPlants(familyPlants);
    }
  }, [currentFamily]);

  if (!user) {
    if (authView === "register") {
      return <RegisterForm onSwitchToLogin={() => setAuthView("login")} />;
    }
    if (authView === "recover") {
      return <RecoverPassword onBack={() => setAuthView("login")} />;
    }
    return (
      <LoginForm
        onSwitchToRegister={() => setAuthView("register")}
        onSwitchToRecover={() => setAuthView("recover")}
      />
    );
  }

  // If user has no families, show family selector
  if (families.length === 0 || !currentFamily) {
    if (familyView === "create") {
      return (
        <CreateFamily
          userId={user.idUsuario}
          onBack={() => setFamilyView("list")}
          onCreated={(family) => {
            setFamilies([...families, family]);
            setCurrentFamily(family);
            setFamilyView("list");
          }}
        />
      );
    }
    if (familyView === "join") {
      return (
        <JoinFamily
          userId={user.idUsuario}
          onBack={() => setFamilyView("list")}
          onJoined={(family) => {
            setFamilies([...families, family]);
            setCurrentFamily(family);
            setFamilyView("list");
          }}
        />
      );
    }
    return (
      <FamilySelector
        families={families}
        currentFamily={currentFamily}
        onSelectFamily={(family) => {
          setCurrentFamily(family);
        }}
        onCreateFamily={() => setFamilyView("create")}
        onJoinFamily={() => setFamilyView("join")}
      />
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar
        currentView={appView}
        onNavigate={(view) => {
          setAppView(view as AppView);
          setPlantView("list");
          setFamilyView("list");
        }}
        currentFamily={currentFamily}
        onFamilyClick={() => {
          setAppView("family");
          setFamilyView("list");
        }}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />

      <main className="flex-1 overflow-y-auto pt-16 lg:pt-0">
        {/* Family views */}
        {appView === "family" && (
          <>
            {familyView === "list" && (
              <FamilySelector
                families={families}
                currentFamily={currentFamily}
                onSelectFamily={(family) => {
                  setCurrentFamily(family);
                  setAppView("plants");
                }}
                onCreateFamily={() => setFamilyView("create")}
                onJoinFamily={() => setFamilyView("join")}
              />
            )}
            {familyView === "create" && (
              <CreateFamily
                userId={user.idUsuario}
                onBack={() => setFamilyView("list")}
                onCreated={(family) => {
                  setFamilies([...families, family]);
                  setCurrentFamily(family);
                  setFamilyView("list");
                  setAppView("plants");
                }}
              />
            )}
            {familyView === "join" && (
              <JoinFamily
                userId={user.idUsuario}
                onBack={() => setFamilyView("list")}
                onJoined={(family) => {
                  if (!families.find((f) => f.idFamilia === family.idFamilia)) {
                    setFamilies([...families, family]);
                  }
                  setCurrentFamily(family);
                  setFamilyView("list");
                  setAppView("plants");
                }}
              />
            )}
          </>
        )}

        {/* Plant views */}
        {appView === "plants" && (
          <>
            {plantView === "list" && (
              <PlantList
                plants={plants}
                onSelectPlant={(plant) => {
                  setSelectedPlant(plant);
                  setPlantView("dashboard");
                }}
                onCreatePlant={() => setPlantView("create")}
              />
            )}
            {plantView === "create" && currentFamily && (
              <CreatePlant
                familyId={currentFamily.idFamilia}
                onBack={() => setPlantView("list")}
                onCreated={(plant) => {
                  setPlants([...plants, plant]);
                  setSelectedPlant(plant);
                  setPlantView("dashboard");
                }}
              />
            )}
            {plantView === "dashboard" && selectedPlant && (
              <PlantDashboard
                plant={selectedPlant}
                onEdit={() => {
                  // Could implement edit view
                  setPlantView("list");
                }}
                onTracking={() => setPlantView("tracking")}
                onHistory={() => setPlantView("history")}
              />
            )}
            {plantView === "history" && selectedPlant && (
              <PlantHistory
                plant={selectedPlant}
                onBack={() => setPlantView("dashboard")}
              />
            )}
            {plantView === "tracking" && selectedPlant && (
              <PlantTracking
                plant={selectedPlant}
                onBack={() => setPlantView("dashboard")}
              />
            )}
          </>
        )}

        {/* Notifications */}
        {appView === "notifications" && <NotificationList userId={user.idUsuario} />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster />
    </AuthProvider>
  );
}
