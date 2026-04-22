@echo off
REM Script para automatizar la subida de un proyecto a GitHub.

echo Verificando si el repositorio Git existe en la carpeta actual...
if not exist ".git" (
    echo.
    echo == Inicializando nuevo repositorio Git...
    git init
    git branch -M main
    echo == Repositorio inicializado.
) else (
    echo -- El repositorio Git ya existe. Omitiendo inicializacion.
)

echo.
echo == Verificando la configuracion del repositorio remoto 'origin'...
git remote get-url origin >nul 2>nul
if %errorlevel% equ 0 (
    echo -- El remoto 'origin' ya esta configurado.
) else (
    echo ++ Configurando el repositorio remoto 'origin'...
    git remote add origin https://github.com/Zandokans/Resgistro.git
    echo ++ Remoto 'origin' configurado para https://github.com/Zandokans/Resgistro.git
)

echo.
echo == Verificando la identidad del autor de Git...
git config user.name >nul 2>nul
if %errorlevel% equ 0 (
    echo -- Identidad del autor ya configurada.
) else (
    echo ++ Configurando identidad del autor para este repositorio...
    git config user.name "Zandokans"
    git config user.email "zandokans@users.noreply.github.com"
    echo ++ Identidad configurada como 'Zandokans'.
)

echo.
echo == Agregando todos los archivos y creando un commit...
git add .
git commit -m "Commit automatico: Actualizacion del proyecto"

echo.
echo == Subiendo los cambios a la rama 'main' en GitHub...
git push -u origin main

echo.
echo == Proceso completado. Presiona cualquier tecla para salir.
pause >nul