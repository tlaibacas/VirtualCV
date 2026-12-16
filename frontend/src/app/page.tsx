import { Button, Paper, Typography } from "@mui/material";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6 text-foreground">
      <Paper elevation={2} className="w-full max-w-md space-y-4 p-8">
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
          VirtualCV
        </Typography>

        <div className="flex flex-wrap gap-3">
          <Button variant="contained" color="primary">
            Primary
          </Button>

          <Button variant="outlined" color="secondary">
            Secondary
          </Button>
        </div>

        <div className="rounded-lg bg-primary/10 p-4 text-primary">
          Elemento estilizado com Tailwind.
        </div>
      </Paper>
    </main>
  );
}
