package com.example.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val PinkScheme = lightColorScheme(
    primary = PinkPrimary,
    onPrimary = Color.White,
    primaryContainer = Color(0xFFFFE4EC),
    onPrimaryContainer = Color(0xFF590D22),
    secondary = PinkSecondary,
    onSecondary = Color.White,
    secondaryContainer = Color(0xFFFFF0F3),
    onSecondaryContainer = Color(0xFF800F2F),
    tertiary = PinkTertiary,
    background = PinkBackground,
    surface = PinkSurface,
    surfaceVariant = Color(0xFFFFEDF2),
    onSurface = Color(0xFF2B1921),
    onSurfaceVariant = Color(0xFF6E4F5D)
)

private val BlueScheme = lightColorScheme(
    primary = BluePrimary,
    onPrimary = Color.White,
    primaryContainer = Color(0xFFCAF0F8),
    onPrimaryContainer = Color(0xFF03045E),
    secondary = BlueSecondary,
    onSecondary = Color.White,
    secondaryContainer = Color(0xFFE0F7FA),
    onSecondaryContainer = Color(0xFF005082),
    tertiary = BlueTertiary,
    background = BlueBackground,
    surface = BlueSurface,
    surfaceVariant = Color(0xFFE8F6FC),
    onSurface = Color(0xFF102A43),
    onSurfaceVariant = Color(0xFF486581)
)

private val GoldScheme = lightColorScheme(
    primary = GoldPrimary,
    onPrimary = Color.White,
    primaryContainer = Color(0xFFFEF3C7),
    onPrimaryContainer = Color(0xFF78350F),
    secondary = GoldSecondary,
    onSecondary = Color.White,
    secondaryContainer = Color(0xFFFFFBEB),
    onSecondaryContainer = Color(0xFF92400E),
    tertiary = GoldTertiary,
    background = GoldBackground,
    surface = GoldSurface,
    surfaceVariant = Color(0xFFFEF9E7),
    onSurface = Color(0xFF271C19),
    onSurfaceVariant = Color(0xFF6B5344)
)

private val ChristmasScheme = lightColorScheme(
    primary = XmasPrimary,
    onPrimary = Color.White,
    primaryContainer = Color(0xFFFFE5E7),
    onPrimaryContainer = Color(0xFF660708),
    secondary = XmasSecondary,
    onSecondary = Color.White,
    secondaryContainer = Color(0xFFD8F3DC),
    onSecondaryContainer = Color(0xFF1B4332),
    tertiary = XmasTertiary,
    background = XmasBackground,
    surface = Color.White,
    surfaceVariant = Color(0xFFFFEFEA),
    onSurface = Color(0xFF221617),
    onSurfaceVariant = Color(0xFF64484A)
)

@Composable
fun CoupleBaseTheme(
    themeKey: String = "christmas",
    content: @Composable () -> Unit
) {
    val colorScheme = when (themeKey) {
        "blue" -> BlueScheme
        "gold" -> GoldScheme
        "christmas" -> ChristmasScheme
        else -> PinkScheme
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = Typography,
        content = content
    )
}
