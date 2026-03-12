import { Bell, Search, User } from "lucide-react";

export function Navbar() {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-30">
      <div className="flex items-center bg-background border border-border rounded-xl px-3 py-1.5 w-64 md:w-96 shadow-sm focus-within:ring-2 focus-within:ring-primary/20 transition-all">
        <Search className="w-4 h-4 text-muted-foreground mr-2" />
        <input 
          type="text" 
          placeholder="Search quotes, files..." 
          className="bg-transparent border-none outline-none text-sm w-full text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <div className="flex items-center space-x-4">
        <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors hover:bg-muted rounded-full">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-card"></span>
        </button>
        
        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-primary to-accent p-[2px]">
          <div className="h-full w-full rounded-full bg-card flex items-center justify-center">
            <User className="w-4 h-4 text-foreground" />
          </div>
        </div>
      </div>
    </header>
  );
}
